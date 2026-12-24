/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Inject, Injectable, Optional } from '@nestjs/common';
import * as Redis from 'ioredis';
import { Brackets, In } from 'typeorm';
import { DI } from '@/di-symbols.js';
import type { Config } from '@/config.js';
import { QueueService } from '@/core/QueueService.js';
import { IdService } from '@/core/IdService.js';
import { GlobalEventService } from '@/core/GlobalEventService.js';
import { UserEntityService } from '@/core/entities/UserEntityService.js';
import { ChatEntityService } from '@/core/entities/ChatEntityService.js';
import { ApRendererService } from '@/core/activitypub/ApRendererService.js';
import { PushNotificationService } from '@/core/PushNotificationService.js';
import { bindThis } from '@/decorators.js';
import type { ChatApprovalsRepository, ChatMessagesRepository, ChatRoomInvitationsRepository, ChatRoomMembershipsRepository, ChatRoomsRepository, MiChatMessage, MiChatRoom, MiChatRoomMembership, MiDriveFile, MiNote, MiUser, MutingsRepository, NotesRepository, UsersRepository } from '@/models/_.js';
import { UserBlockingService } from '@/core/UserBlockingService.js';
import { QueryService } from '@/core/QueryService.js';
import { RoleService } from '@/core/RoleService.js';
import { UserFollowingService } from '@/core/UserFollowingService.js';
import { MiChatRoomInvitation } from '@/models/ChatRoomInvitation.js';
import { Packed } from '@/misc/json-schema.js';
import { sqlLikeEscape } from '@/misc/sql-like-escape.js';
import { CustomEmojiService } from '@/core/CustomEmojiService.js';
import { emojiRegex } from '@/misc/emoji-regex.js';
import { NotificationService } from '@/core/NotificationService.js';
import { ModerationLogService } from '@/core/ModerationLogService.js';
import { TimeService } from '@/global/TimeService.js';
import { CacheService } from '@/core/CacheService.js';
import { isLocalUser } from '@/models/User.js';
import { getDirectMessageConversationKey, getSpecifiedOtherRecipientIds, isDirectMessageNote } from '@/misc/is-direct-message-note.js';

const MAX_ROOM_MEMBERS = 30;
const MAX_REACTIONS_PER_MESSAGE = 100;
const isCustomEmojiRegexp = /^:([\w+-]+)(?:@\.)?:$/;
const unreadKey = (userId: string) => `newChatMessagesExists:${userId}`;
const directUnreadKey = (userId: string) => `newDirectMessagesExists:${userId}`;
const CANONICAL_PARTICIPANTS_SQL = 'ARRAY(SELECT DISTINCT pid::text FROM unnest(array_append("note"."visibleUserIds", "note"."userId")) AS pid ORDER BY pid::text)';

async function execChatBatch(batch: Redis.ChainableCommander) {
	const rows = await batch.exec();
	if (rows == null) throw new Error('Chat Redis transaction aborted');
	return rows.map(([error, value]) => {
		if (error) throw error;
		return value;
	});
}

// TODO: ReactionServiceのやつと共通化
function normalizeEmojiString(x: string) {
	const match = emojiRegex.exec(x);
	if (match) {
		// 合字を含む1つの絵文字
		const unicode = match[0];

		// 異体字セレクタ除去
		return unicode.match('\u200d') ? unicode : unicode.replace(/\ufe0f/g, '');
	} else {
		throw new Error('invalid emoji');
	}
}

export class ChatPermissionError extends Error {
	constructor() {
		super('Chat is not permitted.');
	}
}

@Injectable()
export class ChatService {
	constructor(
		@Inject(DI.config)
		private config: Config,

		@Inject(DI.redis)
		private redisClient: Redis.Redis,

		@Inject(DI.usersRepository)
		private usersRepository: UsersRepository,

		@Inject(DI.chatMessagesRepository)
		private chatMessagesRepository: ChatMessagesRepository,

		@Inject(DI.chatApprovalsRepository)
		private chatApprovalsRepository: ChatApprovalsRepository,

		@Inject(DI.chatRoomsRepository)
		private chatRoomsRepository: ChatRoomsRepository,

		@Inject(DI.chatRoomInvitationsRepository)
		private chatRoomInvitationsRepository: ChatRoomInvitationsRepository,

		@Inject(DI.chatRoomMembershipsRepository)
		private chatRoomMembershipsRepository: ChatRoomMembershipsRepository,

		@Inject(DI.mutingsRepository)
		private mutingsRepository: MutingsRepository,

		private userEntityService: UserEntityService,
		private chatEntityService: ChatEntityService,
		private idService: IdService,
		private globalEventService: GlobalEventService,
		private apRendererService: ApRendererService,
		private queueService: QueueService,
		private pushNotificationService: PushNotificationService,
		private notificationService: NotificationService,
		private userBlockingService: UserBlockingService,
		private queryService: QueryService,
		private roleService: RoleService,
		private userFollowingService: UserFollowingService,
		private customEmojiService: CustomEmojiService,
		private moderationLogService: ModerationLogService,
		private readonly timeService: TimeService,
		private readonly cacheService: CacheService,
		@Optional() @Inject(DI.notesRepository)
		private readonly notesRepository?: NotesRepository,
	) {
	}

	private async removeUnreadMembers(
		userId: MiUser['id'],
		entries: { member: string; legacyKey?: string }[],
		notifyWhenCleared = true,
		setKey = unreadKey(userId),
		clearEvent: 'readAllChatMessages' | 'readAllDirectMessages' = 'readAllChatMessages',
	): Promise<void> {
		if (entries.length === 0) return;
		const tx = this.redisClient.multi();
		const sremIndices: number[] = [];
		let cmdIndex = 0;
		for (const entry of entries) {
			if (entry.legacyKey) {
				tx.del(entry.legacyKey);
				cmdIndex++;
			}
			tx.srem(setKey, entry.member);
			sremIndices.push(cmdIndex);
			cmdIndex++;
		}
		if (notifyWhenCleared) {
			tx.scard(setKey);
		}
		const results = await execChatBatch(tx);
		if (!notifyWhenCleared) return;
		const removedAny = sremIndices.some(idx => Number(results[idx]) > 0);
		const remaining = Number(results[results.length - 1]);
		if (removedAny && remaining === 0) {
			await this.globalEventService.publishMainStream(userId, clearEvent, undefined);
		}
	}

	@bindThis
	public async getChatAvailability(userId: MiUser['id']): Promise<{ read: boolean; write: boolean; }> {
		const policies = await this.roleService.getUserPolicies(userId);

		switch (policies.chatAvailability) {
			case 'available':
				return {
					read: true,
					write: true,
				};
			case 'readonly':
				return {
					read: true,
					write: false,
				};
			case 'unavailable':
				return {
					read: false,
					write: false,
				};
			default:
				throw new Error('invalid chat availability (unreachable)');
		}
	}

	/** getChatAvailabilityの糖衣。主にAPI呼び出し時に走らせて、権限的に問題ない場合はそのまま続行する */
	@bindThis
	public async checkChatAvailability(userId: MiUser['id'], permission: 'read' | 'write') {
		const policy = await this.getChatAvailability(userId);
		if (policy[permission] === false) {
			throw new ChatPermissionError();
		}
	}

	@bindThis
	public async createMessageToUser(fromUser: { id: MiUser['id']; host: MiUser['host']; }, toUser: MiUser, params: {
		text?: string | null;
		file?: MiDriveFile | null;
		uri?: string | null;
	}): Promise<Packed<'ChatMessageLiteFor1on1'>> {
		if (fromUser.id === toUser.id) {
			throw new Error('yourself');
		}

		const approvals = await this.chatApprovalsRepository.createQueryBuilder('approval')
			.where(new Brackets(qb => { // 自分が相手を許可しているか
				qb.where('approval.userId = :fromUserId', { fromUserId: fromUser.id })
					.andWhere('approval.otherId = :toUserId', { toUserId: toUser.id });
			}))
			.orWhere(new Brackets(qb => { // 相手が自分を許可しているか
				qb.where('approval.userId = :toUserId', { toUserId: toUser.id })
					.andWhere('approval.otherId = :fromUserId', { fromUserId: fromUser.id });
			}))
			.take(2)
			.getMany();

		const otherApprovedMe = approvals.some(approval => approval.userId === toUser.id);
		const iApprovedOther = approvals.some(approval => approval.userId === fromUser.id);

		if (!otherApprovedMe) {
			if (toUser.chatScope === 'none') {
				throw new ChatPermissionError();
			} else if (toUser.chatScope === 'followers') {
				const isFollower = await this.userFollowingService.isFollowing(fromUser.id, toUser.id);
				if (!isFollower) {
					throw new ChatPermissionError();
				}
			} else if (toUser.chatScope === 'following') {
				const isFollowing = await this.userFollowingService.isFollowing(toUser.id, fromUser.id);
				if (!isFollowing) {
					throw new ChatPermissionError();
				}
			} else if (toUser.chatScope === 'mutual') {
				const isMutual = await this.userFollowingService.isMutual(fromUser.id, toUser.id);
				if (!isMutual) {
					throw new ChatPermissionError();
				}
			}
		}

		if (!(await this.getChatAvailability(toUser.id)).write) {
			throw new ChatPermissionError();
		}

		const blocked = await this.userBlockingService.checkBlocked(toUser.id, fromUser.id);
		if (blocked) {
			throw new ChatPermissionError();
		}

		const message = {
			id: this.idService.gen(),
			fromUserId: fromUser.id,
			toUserId: toUser.id,
			text: params.text ? params.text.trim() : null,
			fileId: params.file ? params.file.id : null,
			reads: [],
			uri: params.uri ?? null,
		} satisfies Partial<MiChatMessage>;

		const inserted = await this.chatMessagesRepository.insertOne(message);

		// 相手を許可しておく
		if (!iApprovedOther) {
			this.chatApprovalsRepository.insertOne({
				id: this.idService.gen(),
				userId: fromUser.id,
				otherId: toUser.id,
			});
		}

		const packedMessage = await this.chatEntityService.packMessageLiteFor1on1(inserted);

		if (isLocalUser(toUser)) {
			const redisPipeline = this.redisClient.pipeline();
			redisPipeline.set(`newUserChatMessageExists:${toUser.id}:${fromUser.id}`, message.id);
			redisPipeline.sadd(`newChatMessagesExists:${toUser.id}`, `user:${fromUser.id}`);
			redisPipeline.exec();
		}

		if (isLocalUser(fromUser)) {
			// 自分のストリーム
			this.globalEventService.publishChatUserStream(fromUser.id, toUser.id, 'message', packedMessage);
		}

		if (isLocalUser(toUser)) {
			// 相手のストリーム
			this.globalEventService.publishChatUserStream(toUser.id, fromUser.id, 'message', packedMessage);
		}

		// 3秒経っても既読にならなかったらイベント発行
		if (isLocalUser(toUser)) {
			this.timeService.startTimer(async () => {
				const marker = await this.redisClient.get(`newUserChatMessageExists:${toUser.id}:${fromUser.id}`);

				if (marker == null) return; // 既読

				const packedMessageForTo = await this.chatEntityService.packMessageDetailed(inserted, toUser);
				this.globalEventService.publishMainStream(toUser.id, 'newChatMessage', packedMessageForTo);
				this.pushNotificationService.pushNotification(toUser.id, 'newChatMessage', packedMessageForTo);
			}, 3000);
		}

		return packedMessage;
	}

	@bindThis
	public async createMessageToRoom(fromUser: { id: MiUser['id']; host: MiUser['host']; }, toRoom: MiChatRoom, params: {
		text?: string | null;
		file?: MiDriveFile | null;
		uri?: string | null;
	}): Promise<Packed<'ChatMessageLiteForRoom'>> {
		const memberships = (await this.chatRoomMembershipsRepository.findBy({ roomId: toRoom.id })).map(m => ({
			userId: m.userId,
			isMuted: m.isMuted,
		})).concat({ // ownerはmembershipレコードを作らないため
			userId: toRoom.ownerId,
			isMuted: false,
		});

		if (!memberships.some(member => member.userId === fromUser.id)) {
			throw new ChatPermissionError();
		}

		const membershipsOtherThanMe = memberships.filter(member => member.userId !== fromUser.id);

		const message = {
			id: this.idService.gen(),
			fromUserId: fromUser.id,
			toRoomId: toRoom.id,
			text: params.text ? params.text.trim() : null,
			fileId: params.file ? params.file.id : null,
			reads: [],
			uri: params.uri ?? null,
		} satisfies Partial<MiChatMessage>;

		const inserted = await this.chatMessagesRepository.insertOne(message);

		const packedMessage = await this.chatEntityService.packMessageLiteForRoom(inserted);

		this.globalEventService.publishChatRoomStream(toRoom.id, 'message', packedMessage);

		const redisPipeline = this.redisClient.pipeline();
		for (const membership of membershipsOtherThanMe) {
			if (membership.isMuted) continue;

			redisPipeline.set(`newRoomChatMessageExists:${membership.userId}:${toRoom.id}`, message.id);
			redisPipeline.sadd(`newChatMessagesExists:${membership.userId}`, `room:${toRoom.id}`);
		}
		redisPipeline.exec();

		// 3秒経っても既読にならなかったらイベント発行
		this.timeService.startTimer(async () => {
			const redisPipeline = this.redisClient.pipeline();
			for (const membership of membershipsOtherThanMe) {
				redisPipeline.get(`newRoomChatMessageExists:${membership.userId}:${toRoom.id}`);
			}
			const markers = await redisPipeline.exec();
			if (markers == null) throw new Error('redis error');

			if (markers.every(marker => marker[1] == null)) return;

			const packedMessageForTo = await this.chatEntityService.packMessageDetailed(inserted);

			for (let i = 0; i < membershipsOtherThanMe.length; i++) {
				const marker = markers[i][1];
				if (marker == null) continue;

				this.globalEventService.publishMainStream(membershipsOtherThanMe[i].userId, 'newChatMessage', packedMessageForTo);
				this.pushNotificationService.pushNotification(membershipsOtherThanMe[i].userId, 'newChatMessage', packedMessageForTo);
			}
		}, 3000);

		return packedMessage;
	}

	@bindThis
	public async readUserChatMessage(
		readerId: MiUser['id'],
		senderId: MiUser['id'],
	): Promise<void> {
		await this.removeUnreadMembers(readerId, [{
			member: `user:${senderId}`,
			legacyKey: `newUserChatMessageExists:${readerId}:${senderId}`,
		}]);
	}

	@bindThis
	public async readRoomChatMessage(
		readerId: MiUser['id'],
		roomId: MiChatRoom['id'],
	): Promise<void> {
		await this.removeUnreadMembers(readerId, [{
			member: `room:${roomId}`,
			legacyKey: `newRoomChatMessageExists:${readerId}:${roomId}`,
		}]);
	}

	@bindThis
	public async readAllChatMessages(
		readerId: MiUser['id'],
		includeDirectMessages = false,
	): Promise<void> {
		if (!includeDirectMessages) {
			await this.migrateLegacyDirectUnreadMembers(readerId);
		}
		await this.redisClient.eval(`
			for _, entry in ipairs(redis.call('SMEMBERS', KEYS[1])) do
				local kind, id = entry:match('^(%a+):(.+)$')
				if kind == 'user' or kind == 'room' then
					redis.call('DEL', KEYS[kind == 'user' and 2 or 3] .. id)
				end
			end
			return redis.call('DEL', KEYS[1])
		`, 3, unreadKey(readerId), `newUserChatMessageExists:${readerId}:`, `newRoomChatMessageExists:${readerId}:`);
		await this.globalEventService.publishMainStream(readerId, 'readAllChatMessages', undefined);
		if (includeDirectMessages) {
			await this.redisClient.del(directUnreadKey(readerId));
			await this.globalEventService.publishMainStream(readerId, 'readAllDirectMessages', undefined);
		}
	}

	@bindThis
	public async markDirectMessageUnread(recipientId: MiUser['id'], conversationKey: string, _noteId: MiNote['id']): Promise<void> {
		await this.redisClient.sadd(directUnreadKey(recipientId), conversationKey);
	}

	@bindThis
	public async readDirectMessage(readerId: MiUser['id'], conversationKey: string): Promise<void> {
		await this.migrateLegacyDirectUnreadMembers(readerId);
		await this.removeUnreadMembers(
			readerId,
			[{ member: conversationKey, legacyKey: `newDirectMessageExists:${readerId}:${conversationKey}` }],
			true,
			directUnreadKey(readerId),
			'readAllDirectMessages',
		);
	}

	@bindThis
	public async clearUserRelationshipUnread(userId: MiUser['id'], otherId: MiUser['id']): Promise<void> {
		await this.migrateLegacyDirectUnreadMembers(userId);
		await Promise.all([
			this.removeUnreadMembers(userId, [
				{ member: `user:${otherId}`, legacyKey: `newUserChatMessageExists:${userId}:${otherId}` },
			]),
			this.removeUnreadMembers(
				userId,
				[{ member: `fed:${otherId}`, legacyKey: `newDirectMessageExists:${userId}:fed:${otherId}` }],
				true,
				directUnreadKey(userId),
				'readAllDirectMessages',
			),
		]);
	}

	@bindThis
	public async clearRoomInvitationUnread(userId: MiUser['id'], roomIds: MiChatRoom['id'][]): Promise<void> {
		if (roomIds.length === 0) return;
		await this.removeUnreadMembers(userId, roomIds.map(roomId => ({
			member: `invite:${roomId}`,
			legacyKey: `newChatRoomInvitationExists:${userId}:${roomId}`,
		})));
	}

	@bindThis
	public async reconcileDeletedDirectMessage(note: Pick<MiNote, 'id' | 'userId' | 'visibility' | 'visibleUserIds' | 'channelId'>): Promise<void> {
		if (!this.notesRepository || !isDirectMessageNote(note)) return;
		const recipientIds = getSpecifiedOtherRecipientIds(note);
		for (const recipientId of recipientIds) {
			const key = getDirectMessageConversationKey(note, recipientId);
			if (!key) continue;
			await this.migrateLegacyDirectUnreadMembers(recipientId);
			const isMarkedUnread = await this.redisClient.sismember(directUnreadKey(recipientId), key);
			if (isMarkedUnread !== 1) continue;
			const stillHasUnread = await this.hasValidDirectMessageForKey(recipientId, key);
			if (!stillHasUnread) {
				await this.readDirectMessage(recipientId, key);
			}
		}
	}

	@bindThis
	public findMessageById(messageId: MiChatMessage['id']) {
		return this.chatMessagesRepository.findOneBy({ id: messageId });
	}

	@bindThis
	public findMyMessageById(userId: MiUser['id'], messageId: MiChatMessage['id']) {
		return this.chatMessagesRepository.findOneBy({ id: messageId, fromUserId: userId });
	}

	@bindThis
	public async hasPermissionToViewRoomTimeline(me: MiUser, room: MiChatRoom) {
		if (await this.isRoomMember(room, me.id)) {
			return true;
		} else {
			const iAmModerator = await this.roleService.isModerator(me);
			if (iAmModerator) {
				return true;
			}

			return false;
		}
	}

	@bindThis
	public async deleteMessage(message: MiChatMessage) {
		await this.chatMessagesRepository.delete(message.id);

		if (message.toUserId) {
			const [fromUser, toUser] = await Promise.all([
				this.cacheService.findUserById(message.fromUserId),
				this.cacheService.findUserById(message.toUserId),
			]);

			if (isLocalUser(fromUser)) this.globalEventService.publishChatUserStream(message.fromUserId, message.toUserId, 'deleted', message.id);
			if (isLocalUser(toUser)) {
				this.globalEventService.publishChatUserStream(message.toUserId, message.fromUserId, 'deleted', message.id);
				const remaining = await this.chatMessagesRepository.existsBy({
					fromUserId: message.fromUserId,
					toUserId: message.toUserId,
				});
				if (!remaining) {
					await this.readUserChatMessage(message.toUserId, message.fromUserId);
				}
			}

			if (isLocalUser(fromUser) && this.userEntityService.isRemoteUser(toUser)) {
				//const activity = this.apRendererService.addContext(this.apRendererService.renderDelete(this.apRendererService.renderTombstone(`${this.config.url}/notes/${message.id}`), fromUser));
				//this.queueService.deliver(fromUser, activity, toUser.inbox);
			}
		} else if (message.toRoomId) {
			this.globalEventService.publishChatRoomStream(message.toRoomId, 'deleted', message.id);
			const remaining = await this.chatMessagesRepository.existsBy({ toRoomId: message.toRoomId });
			if (!remaining) {
				const room = await this.chatRoomsRepository.findOneBy({ id: message.toRoomId });
				if (room) {
					const memberships = await this.chatRoomMembershipsRepository.findBy({ roomId: room.id });
					const memberIds = [...new Set([room.ownerId, ...memberships.map(m => m.userId)])];
					await Promise.all(memberIds.map(uid => this.readRoomChatMessage(uid, room.id)));
				}
			}
		}
	}

	@bindThis
	public async userTimeline(meId: MiUser['id'], otherId: MiUser['id'], limit: number, sinceId?: MiChatMessage['id'] | null, untilId?: MiChatMessage['id'] | null) {
		const query = this.queryService.makePaginationQuery(this.chatMessagesRepository.createQueryBuilder('message'), sinceId, untilId)
			.andWhere(new Brackets(qb => {
				qb
					.where(new Brackets(qb => {
						qb
							.where('message.fromUserId = :meId')
							.andWhere('message.toUserId = :otherId');
					}))
					.orWhere(new Brackets(qb => {
						qb
							.where('message.fromUserId = :otherId')
							.andWhere('message.toUserId = :meId');
					}));
			}))
			.setParameter('meId', meId)
			.setParameter('otherId', otherId);

		const messages = await query.take(limit).getMany();

		return messages;
	}

	@bindThis
	public async roomTimeline(roomId: MiChatRoom['id'], limit: number, sinceId?: MiChatMessage['id'] | null, untilId?: MiChatMessage['id'] | null) {
		const query = this.queryService.makePaginationQuery(this.chatMessagesRepository.createQueryBuilder('message'), sinceId, untilId)
			.andWhere('message.toRoomId = :roomId', { roomId })
			.leftJoinAndSelect('message.file', 'file')
			.leftJoinAndSelect('message.fromUser', 'fromUser');

		const messages = await query.take(limit).getMany();

		return messages;
	}

	@bindThis
	public async userHistory(meId: MiUser['id'], limit: number): Promise<MiChatMessage[]> {
		const history: MiChatMessage[] = [];

		const mutingQuery = this.mutingsRepository.createQueryBuilder('muting')
			.select('muting.muteeId')
			.where('muting.muterId = :muterId', { muterId: meId });

		for (let i = 0; i < limit; i++) {
			const found = history.map(m => (m.fromUserId === meId) ? m.toUserId! : m.fromUserId!);

			const query = this.chatMessagesRepository.createQueryBuilder('message')
				.orderBy('message.id', 'DESC')
				.where(new Brackets(qb => {
					qb
						.where('message.fromUserId = :meId', { meId: meId })
						.orWhere('message.toUserId = :meId', { meId: meId });
				}))
				.andWhere('message.toRoomId IS NULL')
				.andWhere(`message.fromUserId NOT IN (${ mutingQuery.getQuery() })`)
				.andWhere(`message.toUserId NOT IN (${ mutingQuery.getQuery() })`);

			if (found.length > 0) {
				query.andWhere('message.fromUserId NOT IN (:...found)', { found: found });
				query.andWhere('message.toUserId NOT IN (:...found)', { found: found });
			}

			query.setParameters(mutingQuery.getParameters());

			const message = await query.getOne();

			if (message) {
				history.push(message);
			} else {
				break;
			}
		}

		return history;
	}

	@bindThis
	public async roomHistory(meId: MiUser['id'], limit: number): Promise<MiChatMessage[]> {
		// TODO: 一回のクエリにまとめられるかも
		const [memberRoomIds, ownedRoomIds] = await Promise.all([
			this.chatRoomMembershipsRepository.findBy({
				userId: meId,
			}).then(xs => xs.map(x => x.roomId)),
			this.chatRoomsRepository.findBy({
				ownerId: meId,
			}).then(xs => xs.map(x => x.id)),
		]);

		const roomIds = memberRoomIds.concat(ownedRoomIds);

		if (memberRoomIds.length === 0 && ownedRoomIds.length === 0) {
			return [];
		}

		const history: MiChatMessage[] = [];

		for (let i = 0; i < limit; i++) {
			const found = history.map(m => m.toRoomId!);

			const query = this.chatMessagesRepository.createQueryBuilder('message')
				.orderBy('message.id', 'DESC')
				.where('message.toRoomId IN (:...roomIds)', { roomIds });

			if (found.length > 0) {
				query.andWhere('message.toRoomId NOT IN (:...found)', { found: found });
			}

			const message = await query.getOne();

			if (message) {
				history.push(message);
			} else {
				break;
			}
		}

		return history;
	}

	@bindThis
	public async getUserReadStateMap(userId: MiUser['id'], otherIds: MiUser['id'][]) {
		const readStateMap: Record<MiUser['id'], boolean> = {};

		const redisPipeline = this.redisClient.pipeline();

		for (const otherId of otherIds) {
			redisPipeline.get(`newUserChatMessageExists:${userId}:${otherId}`);
		}

		const markers = await redisPipeline.exec();
		if (markers == null) throw new Error('redis error');

		for (let i = 0; i < otherIds.length; i++) {
			const marker = markers[i][1];
			readStateMap[otherIds[i]] = marker == null;
		}

		return readStateMap;
	}

	@bindThis
	public async getRoomReadStateMap(userId: MiUser['id'], roomIds: MiChatRoom['id'][]) {
		const readStateMap: Record<MiChatRoom['id'], boolean> = {};

		const redisPipeline = this.redisClient.pipeline();

		for (const roomId of roomIds) {
			redisPipeline.get(`newRoomChatMessageExists:${userId}:${roomId}`);
		}

		const markers = await redisPipeline.exec();
		if (markers == null) throw new Error('redis error');

		for (let i = 0; i < roomIds.length; i++) {
			const marker = markers[i][1];
			readStateMap[roomIds[i]] = marker == null;
		}

		return readStateMap;
	}

	private async hasValidDirectMessageForKey(userId: MiUser['id'], key: string, excludedSenderIds: string[] = []): Promise<boolean> {
		if (!this.notesRepository) return true;
		if (key.startsWith('fed:')) {
			const otherId = key.slice('fed:'.length);
			if (!otherId || excludedSenderIds.includes(otherId)) return false;
			const qb = this.notesRepository.createQueryBuilder('note')
				.select('note.id')
				.where('note.visibility = \'specified\'')
				.andWhere('note.channelId IS NULL')
				.andWhere('note.userId = :otherId', { otherId })
				.andWhere(':meIdAsList <@ note.visibleUserIds', { meIdAsList: [userId] })
				.andWhere('cardinality(array_remove(array_remove(note.visibleUserIds, note.userId), :meId)) = 0', { meId: userId });
			this.queryService?.generateMutedNoteThreadQuery(qb, { id: userId });
			return (await qb.limit(1).getOne()) != null;
		}
		if (key.startsWith('fedGroup:')) {
			const participantIds = key.slice('fedGroup:'.length).split(',').filter(Boolean);
			if (participantIds.length < 3 || !participantIds.includes(userId)) return false;
			const qb = this.notesRepository.createQueryBuilder('note')
				.select('note.id')
				.where('note.visibility = \'specified\'')
				.andWhere('note.channelId IS NULL')
				.andWhere('note.userId != :meId', { meId: userId })
				.andWhere(':meIdAsList <@ note.visibleUserIds', { meIdAsList: [userId] })
				.andWhere(`${CANONICAL_PARTICIPANTS_SQL} = :canonicalIds`, { canonicalIds: participantIds });
			if (excludedSenderIds.length > 0) {
				qb.andWhere('note.userId NOT IN (:...excludedSenderIds)', { excludedSenderIds });
			}
			this.queryService?.generateMutedNoteThreadQuery(qb, { id: userId });
			return (await qb.limit(1).getOne()) != null;
		}
		return false;
	}

	private async findStaleChatUnreadMembers(userId: MiUser['id'], members: string[]): Promise<string[]> {
		const stale: string[] = [];
		const userMembers: { member: string; otherId: string }[] = [];
		const roomMembers: { member: string; roomId: string }[] = [];
		const inviteMembers: { member: string; roomId: string }[] = [];

		for (const member of members) {
			if (member.startsWith('user:')) {
				const otherId = member.slice('user:'.length);
				if (otherId) userMembers.push({ member, otherId });
				else stale.push(member);
			} else if (member.startsWith('room:')) {
				const roomId = member.slice('room:'.length);
				if (roomId) roomMembers.push({ member, roomId });
				else stale.push(member);
			} else if (member.startsWith('invite:')) {
				const roomId = member.slice('invite:'.length);
				if (roomId) inviteMembers.push({ member, roomId });
				else stale.push(member);
			} else {
				stale.push(member);
			}
		}

		if (this.roleService && (userMembers.length > 0 || roomMembers.length > 0 || inviteMembers.length > 0)) {
			const availability = await this.getChatAvailability(userId);
			if (!availability.read) {
				for (const item of userMembers) stale.push(item.member);
				for (const item of roomMembers) stale.push(item.member);
				for (const item of inviteMembers) stale.push(item.member);
				userMembers.length = 0;
				roomMembers.length = 0;
				inviteMembers.length = 0;
			}
		}

		if (this.cacheService && userMembers.length > 0) {
			const relations = await this.cacheService.getUserRelations(userId, userMembers.map(x => x.otherId));
			const activeCandidates: { member: string; otherId: string }[] = [];
			for (const item of userMembers) {
				const rel = relations.get(item.otherId);
				if (rel?.isMuting || rel?.isBlocking) {
					stale.push(item.member);
				} else {
					activeCandidates.push(item);
				}
			}
			userMembers.splice(0, userMembers.length, ...activeCandidates);
		}

		if (userMembers.length > 0 && typeof this.chatMessagesRepository?.createQueryBuilder === 'function') {
			const rows = await this.chatMessagesRepository.createQueryBuilder('message')
				.select('DISTINCT message.fromUserId', 'fromUserId')
				.where('message.toUserId = :userId', { userId })
				.andWhere('message.toRoomId IS NULL')
				.andWhere('message.fromUserId IN (:...fromUserIds)', { fromUserIds: userMembers.map(x => x.otherId) })
				.getRawMany<{ fromUserId: string }>();
			const validSenders = new Set(rows.map(r => r.fromUserId));
			for (const item of userMembers) {
				if (!validSenders.has(item.otherId)) stale.push(item.member);
			}
		}

		if (roomMembers.length > 0
			&& typeof this.chatRoomMembershipsRepository?.find === 'function'
			&& typeof this.chatRoomsRepository?.find === 'function'
			&& typeof this.chatMessagesRepository?.createQueryBuilder === 'function') {
			const candidateRoomIds = roomMembers.map(x => x.roomId);
			const [memberships, ownedRooms] = await Promise.all([
				this.chatRoomMembershipsRepository.find({ select: { roomId: true }, where: { userId, roomId: In(candidateRoomIds) } }),
				this.chatRoomsRepository.find({ select: { id: true }, where: { ownerId: userId, id: In(candidateRoomIds) } }),
			]);
			const accessibleRoomIds = [...new Set([...memberships.map(m => m.roomId), ...ownedRooms.map(r => r.id)])];
			const activeRooms = new Set<string>();
			if (accessibleRoomIds.length > 0) {
				const rows = await this.chatMessagesRepository.createQueryBuilder('message')
					.select('DISTINCT message.toRoomId', 'toRoomId')
					.where('message.toRoomId IN (:...roomIds)', { roomIds: accessibleRoomIds })
					.getRawMany<{ toRoomId: string }>();
				for (const row of rows) {
					if (row.toRoomId) activeRooms.add(row.toRoomId);
				}
			}
			for (const item of roomMembers) {
				if (!activeRooms.has(item.roomId)) stale.push(item.member);
			}
		}

		if (inviteMembers.length > 0 && typeof this.chatRoomInvitationsRepository?.find === 'function') {
			const invites = await this.chatRoomInvitationsRepository.find({
				select: { roomId: true },
				where: { userId, roomId: In(inviteMembers.map(x => x.roomId)), ignored: false },
			});
			const validInviteRooms = new Set(invites.map(i => i.roomId));
			for (const item of inviteMembers) {
				if (!validInviteRooms.has(item.roomId)) stale.push(item.member);
			}
		}

		return stale;
	}

	private async findStaleDirectUnreadMembers(userId: MiUser['id'], members: string[]): Promise<string[]> {
		const stale: string[] = [];
		const fedMembers: { member: string; otherId: string }[] = [];
		const fedGroupMembers: { member: string; participantIds: string[] }[] = [];

		for (const member of members) {
			if (member.startsWith('fed:')) {
				const otherId = member.slice('fed:'.length);
				if (otherId) fedMembers.push({ member, otherId });
				else stale.push(member);
			} else if (member.startsWith('fedGroup:')) {
				const participantIds = member.slice('fedGroup:'.length).split(',').filter(Boolean);
				if (participantIds.length >= 3 && participantIds.includes(userId)) {
					fedGroupMembers.push({ member, participantIds });
				} else {
					stale.push(member);
				}
			} else {
				stale.push(member);
			}
		}

		const excludedSenderSet = new Set<string>();
		if (this.cacheService && (fedMembers.length > 0 || fedGroupMembers.length > 0)) {
			const candidateIds = [...new Set([
				...fedMembers.map(x => x.otherId),
				...fedGroupMembers.flatMap(x => x.participantIds.filter(id => id !== userId)),
			])];
			if (candidateIds.length > 0) {
				const relations = await this.cacheService.getUserRelations(userId, candidateIds);
				for (const [targetId, rel] of relations) {
					if (rel.isMuting || rel.isBlocking) excludedSenderSet.add(targetId);
				}
			}
		}
		const excludedSenderIds = [...excludedSenderSet];

		if (fedMembers.length > 0 && this.notesRepository) {
			const activeFedCandidates: { member: string; otherId: string }[] = [];
			for (const item of fedMembers) {
				if (excludedSenderSet.has(item.otherId)) {
					stale.push(item.member);
				} else {
					activeFedCandidates.push(item);
				}
			}
			if (activeFedCandidates.length > 0) {
				const qb = this.notesRepository.createQueryBuilder('note')
					.select('DISTINCT note.userId', 'userId')
					.where('note.visibility = \'specified\'')
					.andWhere('note.channelId IS NULL')
					.andWhere('note.userId IN (:...senderIds)', { senderIds: activeFedCandidates.map(x => x.otherId) })
					.andWhere(':meIdAsList <@ note.visibleUserIds', { meIdAsList: [userId] })
					.andWhere('cardinality(array_remove(array_remove(note.visibleUserIds, note.userId), :meId)) = 0', { meId: userId });
				this.queryService?.generateMutedNoteThreadQuery(qb, { id: userId });
				const rows = await qb.getRawMany<{ userId: string }>();
				const validSenders = new Set(rows.map(r => r.userId));
				for (const item of activeFedCandidates) {
					if (!validSenders.has(item.otherId)) stale.push(item.member);
				}
			}
		}

		if (fedGroupMembers.length > 0 && this.notesRepository) {
			for (const item of fedGroupMembers) {
				const exists = await this.hasValidDirectMessageForKey(userId, item.member, excludedSenderIds);
				if (!exists) stale.push(item.member);
			}
		}

		return stale;
	}

	private isLegacyDirectUnreadMember(member: string): boolean {
		return member.startsWith('fed:') || member.startsWith('fedGroup:');
	}

	private isValidDirectUnreadMember(userId: MiUser['id'], member: string): boolean {
		if (member.startsWith('fed:')) {
			return member.length > 'fed:'.length;
		}
		if (member.startsWith('fedGroup:')) {
			const participantIds = member.slice('fedGroup:'.length).split(',').filter(Boolean);
			return participantIds.length >= 3 && participantIds.includes(userId);
		}
		return false;
	}

	private async migrateLegacyDirectUnreadMembers(userId: MiUser['id'], chatMembers?: string[]): Promise<void> {
		if (typeof this.redisClient.smembers !== 'function') return;
		const members = chatMembers ?? await this.redisClient.smembers(unreadKey(userId));
		const legacyDirect = members.filter(m => this.isLegacyDirectUnreadMember(m));
		if (legacyDirect.length === 0) return;
		const validDirect = legacyDirect.filter(m => this.isValidDirectUnreadMember(userId, m));
		const tx = this.redisClient.multi();
		for (const member of validDirect) tx.sadd(directUnreadKey(userId), member);
		for (const member of legacyDirect) tx.srem(unreadKey(userId), member);
		await execChatBatch(tx);
	}

	private async hasActiveChatUnreadFromMembers(userId: MiUser['id'], chatMembers: string[]): Promise<boolean> {
		if (chatMembers.length === 0) return false;
		const stale = await this.findStaleChatUnreadMembers(userId, chatMembers);
		if (stale.length > 0) {
			await this.removeUnreadMembers(userId, stale.map(member => ({ member })), false);
		}
		return chatMembers.length > stale.length;
	}

	private async hasActiveDirectUnreadFromMembers(userId: MiUser['id'], directMembers: string[]): Promise<boolean> {
		if (directMembers.length === 0) return false;
		const stale = await this.findStaleDirectUnreadMembers(userId, directMembers);
		if (stale.length > 0) {
			await this.removeUnreadMembers(userId, stale.map(member => ({ member })), false, directUnreadKey(userId), 'readAllDirectMessages');
		}
		return directMembers.length > stale.length;
	}

	@bindThis
	public async hasUnreadMessages(userId: MiUser['id']) {
		if (typeof this.redisClient.smembers !== 'function') {
			return (await this.redisClient.scard(unreadKey(userId))) > 0;
		}
		const members = await this.redisClient.smembers(unreadKey(userId));
		if (members.length === 0) return false;
		const hasLegacyDirect = members.some(m => this.isLegacyDirectUnreadMember(m));
		if (hasLegacyDirect) {
			await this.migrateLegacyDirectUnreadMembers(userId, members);
		}
		const chatMembers = hasLegacyDirect ? members.filter(m => !this.isLegacyDirectUnreadMember(m)) : members;
		return await this.hasActiveChatUnreadFromMembers(userId, chatMembers);
	}

	@bindThis
	public async hasUnreadDirectMessages(userId: MiUser['id']) {
		if (typeof this.redisClient.smembers !== 'function') {
			return (await this.redisClient.scard(directUnreadKey(userId))) > 0;
		}
		await this.migrateLegacyDirectUnreadMembers(userId);
		const members = await this.redisClient.smembers(directUnreadKey(userId));
		return await this.hasActiveDirectUnreadFromMembers(userId, members);
	}

	@bindThis
	public async getUnreadFlags(userId: MiUser['id']): Promise<{ hasUnreadChatMessages: boolean; hasUnreadDirectMessages: boolean }> {
		if (typeof this.redisClient.smembers !== 'function') {
			const [chatCount, directCount] = await Promise.all([
				this.redisClient.scard(unreadKey(userId)),
				this.redisClient.scard(directUnreadKey(userId)),
			]);
			return {
				hasUnreadChatMessages: chatCount > 0,
				hasUnreadDirectMessages: directCount > 0,
			};
		}
		const [rawChatMembers, rawDirectMembers] = await Promise.all([
			this.redisClient.smembers(unreadKey(userId)),
			this.redisClient.smembers(directUnreadKey(userId)),
		]);
		const hasLegacyDirect = rawChatMembers.some(m => this.isLegacyDirectUnreadMember(m));
		let chatMembers = rawChatMembers;
		let directMembers = rawDirectMembers;
		if (hasLegacyDirect) {
			await this.migrateLegacyDirectUnreadMembers(userId, rawChatMembers);
			chatMembers = rawChatMembers.filter(m => !this.isLegacyDirectUnreadMember(m));
			const migratedDirect = rawChatMembers.filter(m => this.isValidDirectUnreadMember(userId, m));
			if (migratedDirect.length > 0) {
				directMembers = [...new Set([...rawDirectMembers, ...migratedDirect])];
			}
		}
		const [hasUnreadChatMessages, hasUnreadDirectMessages] = await Promise.all([
			this.hasActiveChatUnreadFromMembers(userId, chatMembers),
			this.hasActiveDirectUnreadFromMembers(userId, directMembers),
		]);
		return { hasUnreadChatMessages, hasUnreadDirectMessages };
	}

	@bindThis
	public async createRoom(owner: MiUser, params: Partial<{
		name: string;
		description: string;
	}>) {
		const room = {
			id: this.idService.gen(),
			name: params.name,
			description: params.description,
			ownerId: owner.id,
		} satisfies Partial<MiChatRoom>;

		const created = await this.chatRoomsRepository.insertOne(room);

		return created;
	}

	@bindThis
	public async hasPermissionToDeleteRoom(me: MiUser, room: MiChatRoom) {
		if (room.ownerId === me.id) {
			return true;
		}

		const iAmModerator = await this.roleService.isModerator(me);
		if (iAmModerator) {
			return true;
		}

		return false;
	}

	@bindThis
	public async deleteRoom(room: MiChatRoom, deleter?: MiUser) {
		await this.chatRoomsRepository.delete(room.id);

		// Erase any message notifications for this room
		const redisPipeline = this.redisClient.pipeline();
		const memberships = await this.chatRoomMembershipsRepository.findBy({ roomId: room.id });
		for (const membership of memberships) {
			redisPipeline.del(`newRoomChatMessageExists:${membership.userId}:${room.id}`);
			redisPipeline.srem(`newChatMessagesExists:${membership.userId}`, `room:${room.id}`);
		}
		await redisPipeline.exec();

		if (deleter) {
			const deleterIsModerator = await this.roleService.isModerator(deleter);

			if (deleterIsModerator) {
				await this.moderationLogService.log(deleter, 'deleteChatRoom', {
					roomId: room.id,
					room: room,
				});
			}
		}
	}

	@bindThis
	public async findMyRoomById(ownerId: MiUser['id'], roomId: MiChatRoom['id']) {
		return await this.chatRoomsRepository.findOneBy({ id: roomId, ownerId: ownerId });
	}

	@bindThis
	public async findRoomById(roomId: MiChatRoom['id']) {
		return await this.chatRoomsRepository.findOne({ where: { id: roomId }, relations: { owner: true } });
	}

	@bindThis
	public async isRoomMember(room: MiChatRoom, userId: MiUser['id']) {
		if (room.ownerId === userId) return true;
		const membership = await this.chatRoomMembershipsRepository.findOneBy({ roomId: room.id, userId });
		return membership != null;
	}

	@bindThis
	public async createRoomInvitation(inviterId: MiUser['id'], roomId: MiChatRoom['id'], inviteeId: MiUser['id']) {
		if (inviterId === inviteeId) {
			throw new Error('yourself');
		}

		const room = await this.chatRoomsRepository.findOneByOrFail({ id: roomId, ownerId: inviterId });

		if (await this.isRoomMember(room, inviteeId)) {
			throw new Error('already member');
		}

		const existingInvitation = await this.chatRoomInvitationsRepository.findOneBy({ roomId, userId: inviteeId });
		if (existingInvitation) {
			throw new Error('already invited');
		}

		const membershipsCount = await this.chatRoomMembershipsRepository.countBy({ roomId });
		if (membershipsCount >= MAX_ROOM_MEMBERS) {
			throw new Error('room is full');
		}

		const [blocked, blocking] = await Promise.all([
			this.userBlockingService.checkBlocked(inviteeId, inviterId),
			this.userBlockingService.checkBlocked(inviterId, inviteeId),
		]);
		if (blocked) {
			throw new Error('blocked');
		}
		if (blocking) {
			throw new Error('blocking');
		}

		const invitation = {
			id: this.idService.gen(),
			roomId: room.id,
			userId: inviteeId,
		} satisfies Partial<MiChatRoomInvitation>;

		const created = await this.chatRoomInvitationsRepository.insertOne(invitation);

		this.notificationService.createNotification(inviteeId, 'chatRoomInvitationReceived', {
			invitationId: invitation.id,
		}, inviterId);

		return created;
	}

	@bindThis
	public async getSentRoomInvitationsWithPagination(roomId: MiChatRoom['id'], limit: number, sinceId?: MiChatRoomInvitation['id'] | null, untilId?: MiChatRoomInvitation['id'] | null) {
		const query = this.queryService.makePaginationQuery(this.chatRoomInvitationsRepository.createQueryBuilder('invitation'), sinceId, untilId)
			.andWhere('invitation.roomId = :roomId', { roomId });

		const invitations = await query.take(limit).getMany();

		return invitations;
	}

	@bindThis
	public async getOwnedRoomsWithPagination(ownerId: MiUser['id'], limit: number, sinceId?: MiChatRoom['id'] | null, untilId?: MiChatRoom['id'] | null) {
		const query = this.queryService.makePaginationQuery(this.chatRoomsRepository.createQueryBuilder('room'), sinceId, untilId)
			.andWhere('room.ownerId = :ownerId', { ownerId });

		const rooms = await query.take(limit).getMany();

		return rooms;
	}

	@bindThis
	public async getReceivedRoomInvitationsWithPagination(userId: MiUser['id'], limit: number, sinceId?: MiChatRoomInvitation['id'] | null, untilId?: MiChatRoomInvitation['id'] | null) {
		const query = this.queryService.makePaginationQuery(this.chatRoomInvitationsRepository.createQueryBuilder('invitation'), sinceId, untilId)
			.andWhere('invitation.userId = :userId', { userId })
			.andWhere('invitation.ignored = FALSE');

		const invitations = await query.take(limit).getMany();

		return invitations;
	}

	@bindThis
	public async joinToRoom(userId: MiUser['id'], roomId: MiChatRoom['id']) {
		const invitation = await this.chatRoomInvitationsRepository.findOneByOrFail({ roomId, userId });

		const membershipsCount = await this.chatRoomMembershipsRepository.countBy({ roomId });
		if (membershipsCount >= MAX_ROOM_MEMBERS) {
			throw new Error('room is full');
		}

		const membership = {
			id: this.idService.gen(),
			roomId: roomId,
			userId: userId,
		} satisfies Partial<MiChatRoomMembership>;

		// TODO: transaction
		await this.chatRoomMembershipsRepository.insertOne(membership);
		await this.chatRoomInvitationsRepository.delete(invitation.id);
		await this.clearRoomInvitationUnread(userId, [roomId]);
	}

	@bindThis
	public async ignoreRoomInvitation(userId: MiUser['id'], roomId: MiChatRoom['id']) {
		const invitation = await this.chatRoomInvitationsRepository.findOneByOrFail({ roomId, userId });
		await this.chatRoomInvitationsRepository.update(invitation.id, { ignored: true });
		await this.clearRoomInvitationUnread(userId, [roomId]);
	}

	@bindThis
	public async leaveRoom(userId: MiUser['id'], roomId: MiChatRoom['id']) {
		const membership = await this.chatRoomMembershipsRepository.findOneByOrFail({ roomId, userId });
		await this.chatRoomMembershipsRepository.delete(membership.id);
		await this.readRoomChatMessage(userId, roomId);
	}

	@bindThis
	public async muteRoom(userId: MiUser['id'], roomId: MiChatRoom['id'], mute: boolean) {
		const membership = await this.chatRoomMembershipsRepository.findOneByOrFail({ roomId, userId });
		await this.chatRoomMembershipsRepository.update(membership.id, { isMuted: mute });
	}

	@bindThis
	public async updateRoom(room: MiChatRoom, params: {
		name?: string;
		description?: string;
	}): Promise<MiChatRoom> {
		return this.chatRoomsRepository.createQueryBuilder().update()
			.set(params)
			.where('id = :id', { id: room.id })
			.returning('*')
			.execute()
			.then((response) => {
				return response.raw[0];
			});
	}

	@bindThis
	public async getRoomMembershipsWithPagination(roomId: MiChatRoom['id'], limit: number, sinceId?: MiChatRoomMembership['id'] | null, untilId?: MiChatRoomMembership['id'] | null) {
		const query = this.queryService.makePaginationQuery(this.chatRoomMembershipsRepository.createQueryBuilder('membership'), sinceId, untilId)
			.andWhere('membership.roomId = :roomId', { roomId });

		const memberships = await query.take(limit).getMany();

		return memberships;
	}

	@bindThis
	public async searchMessages(meId: MiUser['id'], query: string, limit: number, params: {
		userId?: MiUser['id'] | null;
		roomId?: MiChatRoom['id'] | null;
	}) {
		const q = this.chatMessagesRepository.createQueryBuilder('message');

		if (params.userId) {
			q.andWhere(new Brackets(qb => {
				qb
					.where(new Brackets(qb => {
						qb
							.where('message.fromUserId = :meId')
							.andWhere('message.toUserId = :otherId');
					}))
					.orWhere(new Brackets(qb => {
						qb
							.where('message.fromUserId = :otherId')
							.andWhere('message.toUserId = :meId');
					}));
			}))
				.setParameter('meId', meId)
				.setParameter('otherId', params.userId);
		} else if (params.roomId) {
			q.where('message.toRoomId = :roomId', { roomId: params.roomId });
		} else {
			const membershipsQuery = this.chatRoomMembershipsRepository.createQueryBuilder('membership')
				.select('membership.roomId')
				.where('membership.userId = :meId', { meId: meId });

			const ownedRoomsQuery = this.chatRoomsRepository.createQueryBuilder('room')
				.select('room.id')
				.where('room.ownerId = :meId', { meId });

			q.andWhere(new Brackets(qb => {
				qb
					.where('message.fromUserId = :meId')
					.orWhere('message.toUserId = :meId')
					.orWhere(`message.toRoomId IN (${membershipsQuery.getQuery()})`)
					.orWhere(`message.toRoomId IN (${ownedRoomsQuery.getQuery()})`);
			}));

			q.setParameters(membershipsQuery.getParameters());
			q.setParameters(ownedRoomsQuery.getParameters());
		}

		q.andWhere('LOWER(message.text) LIKE :q', { q: `%${ sqlLikeEscape(query.toLowerCase()) }%` });

		q.leftJoinAndSelect('message.file', 'file');
		q.leftJoinAndSelect('message.fromUser', 'fromUser');
		q.leftJoinAndSelect('message.toUser', 'toUser');
		q.leftJoinAndSelect('message.toRoom', 'toRoom');
		q.leftJoinAndSelect('toRoom.owner', 'toRoomOwner');

		const messages = await q.orderBy('message.id', 'DESC').limit(limit).getMany();

		return messages;
	}

	@bindThis
	public async react(messageId: MiChatMessage['id'], userId: MiUser['id'], reaction_: string) {
		let reaction;

		const custom = reaction_.match(isCustomEmojiRegexp);

		if (custom == null) {
			reaction = normalizeEmojiString(reaction_);
		} else {
			const name = custom[1];
			const emoji = await this.customEmojiService.emojisByKeyCache.fetchMaybe(name);

			if (emoji == null) {
				throw new Error('no such emoji');
			} else {
				reaction = `:${name}:`;
			}
		}

		const message = await this.chatMessagesRepository.findOneByOrFail({ id: messageId });

		if (message.fromUserId === userId) {
			throw new Error('cannot react to own message');
		}

		if (message.toRoomId === null && message.toUserId !== userId) {
			throw new Error('cannot react to others message');
		}

		if (message.reactions.length >= MAX_REACTIONS_PER_MESSAGE) {
			throw new Error('too many reactions');
		}

		const room = message.toRoomId ? await this.chatRoomsRepository.findOneByOrFail({ id: message.toRoomId }) : null;

		if (room) {
			if (!await this.isRoomMember(room, userId)) {
				throw new Error('cannot react to others message');
			}
		}

		await this.chatMessagesRepository.createQueryBuilder().update()
			.set({
				reactions: () => `array_append("reactions", '${userId}/${reaction}')`,
			})
			.where('id = :id', { id: message.id })
			.execute();

		if (room) {
			this.globalEventService.publishChatRoomStream(room.id, 'react', {
				messageId: message.id,
				user: await this.userEntityService.pack(userId),
				reaction,
			});
		} else {
			this.globalEventService.publishChatUserStream(message.fromUserId, message.toUserId!, 'react', {
				messageId: message.id,
				reaction,
			});
			this.globalEventService.publishChatUserStream(message.toUserId!, message.fromUserId, 'react', {
				messageId: message.id,
				reaction,
			});
		}
	}

	@bindThis
	public async unreact(messageId: MiChatMessage['id'], userId: MiUser['id'], reaction_: string) {
		let reaction;

		const custom = reaction_.match(isCustomEmojiRegexp);

		if (custom == null) {
			reaction = normalizeEmojiString(reaction_);
		} else { // 削除されたカスタム絵文字のリアクションを削除したいかもしれないので絵文字の存在チェックはする必要なし
			const name = custom[1];
			reaction = `:${name}:`;
		}

		// NOTE: 自分のリアクションを(あれば)削除するだけなので諸々の権限チェックは必要なし

		const message = await this.chatMessagesRepository.findOneByOrFail({ id: messageId });

		const room = message.toRoomId ? await this.chatRoomsRepository.findOneByOrFail({ id: message.toRoomId }) : null;

		await this.chatMessagesRepository.createQueryBuilder().update()
			.set({
				reactions: () => `array_remove("reactions", '${userId}/${reaction}')`,
			})
			.where('id = :id', { id: message.id })
			.execute();

		// TODO: 実際に削除が行われたときのみイベントを発行する

		if (room) {
			this.globalEventService.publishChatRoomStream(room.id, 'unreact', {
				messageId: message.id,
				user: await this.userEntityService.pack(userId),
				reaction,
			});
		} else {
			this.globalEventService.publishChatUserStream(message.fromUserId, message.toUserId!, 'unreact', {
				messageId: message.id,
				reaction,
			});
			this.globalEventService.publishChatUserStream(message.toUserId!, message.fromUserId, 'unreact', {
				messageId: message.id,
				reaction,
			});
		}
	}

	@bindThis
	public async getMyMemberships(userId: MiUser['id'], limit: number, sinceId?: MiChatRoomMembership['id'] | null, untilId?: MiChatRoomMembership['id'] | null) {
		const query = this.queryService.makePaginationQuery(this.chatRoomMembershipsRepository.createQueryBuilder('membership'), sinceId, untilId)
			.andWhere('membership.userId = :userId', { userId });

		const memberships = await query.take(limit).getMany();

		return memberships;
	}
}
