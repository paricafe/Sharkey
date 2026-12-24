/*
 * SPDX-FileCopyrightText: syuilo and other misskey contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import * as mfm from 'mfm-js';
import { DataSource, In, IsNull, Not } from 'typeorm';
import * as Redis from 'ioredis';
import { Inject, Injectable, OnApplicationShutdown, Optional } from '@nestjs/common';
import { UnrecoverableError } from 'bullmq';
import { extractCustomEmojisFromMfm } from '@/misc/extract-custom-emojis-from-mfm.js';
import { extractHashtags } from '@/misc/extract-hashtags.js';
import { concat } from '@/misc/prelude/array.js';
import { isRemoteUser, isLocalUser } from '@/models/User.js';
import { normalizeForSearch } from '@/misc/normalize-for-search.js';
import { bindThis } from '@/decorators.js';
import { isReply } from '@/misc/is-reply.js';
import { isPureRenote } from '@/misc/is-renote.js';
import { extractUrlsForKeyWordCheck } from '@/misc/extract-urls-for-keyword-check.js';
import type { IMentionedRemoteUsers } from '@/models/Note.js';
import { MiNote, shouldUserBeToldAboutNote } from '@/models/Note.js';
import type { NoteEditsRepository, ChannelFollowingsRepository, ChannelsRepository, DriveFilesRepository, FollowingsRepository, InstancesRepository, MiMeta, MutingsRepository, NotesRepository, NoteThreadMutingsRepository, UserListMembershipsRepository, UserProfilesRepository, UsersRepository, PollsRepository, PollVotesRepository, NoteReactionsRepository } from '@/models/_.js';
import { MiDriveFile } from '@/models/DriveFile.js';
import { NoteEdit } from '@/models/NoteEdit.js';
import type { MiApp } from '@/models/App.js';
import type { Queues } from '@/queue/types.js';
import { IdService } from '@/core/IdService.js';
import type { MiUser, MiLocalUser, MiRemoteUser } from '@/models/User.js';
import { MiPoll, type IPoll } from '@/models/Poll.js';
import { MiPollVote } from '@/models/PollVote.js';
import type { MiChannel } from '@/models/Channel.js';
import { RelayService } from '@/core/RelayService.js';
import { FederatedInstanceService } from '@/core/FederatedInstanceService.js';
import { DI } from '@/di-symbols.js';
import type { Config } from '@/config.js';
import InstanceChart from '@/core/chart/charts/instance.js';
import ActiveUsersChart from '@/core/chart/charts/active-users.js';
import { GlobalEventService } from '@/core/GlobalEventService.js';
import { NotificationService } from '@/core/NotificationService.js';
import { UserWebhookService } from '@/core/UserWebhookService.js';
import { QueueService } from '@/core/QueueService.js';
import { NoteEntityService } from '@/core/entities/NoteEntityService.js';
import { DriveFileEntityService } from '@/core/entities/DriveFileEntityService.js';
import { ApRendererService } from '@/core/activitypub/ApRendererService.js';
import { ApDeliverManagerService } from '@/core/activitypub/ApDeliverManagerService.js';
import { RemoteUserResolveService } from '@/core/RemoteUserResolveService.js';
import { RoleService } from '@/core/RoleService.js';
import { SearchService } from '@/core/SearchService.js';
import { FanoutTimelineService } from '@/core/FanoutTimelineService.js';
import { UtilityService } from '@/core/UtilityService.js';
import { UserBlockingService } from '@/core/UserBlockingService.js';
import { CacheService } from '@/core/CacheService.js';
import { IdentifiableError } from '@/misc/identifiable-error.js';
import { LatestNoteService } from '@/core/LatestNoteService.js';
import { NoteCreateService } from '@/core/NoteCreateService.js';
import { NoteDeleteService } from '@/core/NoteDeleteService.js';
import { TimeService } from '@/global/TimeService.js';
import { NoteVisibilityService } from '@/core/NoteVisibilityService.js';
import { CollapsedQueueService } from '@/core/CollapsedQueueService.js';
import { ChannelFederationService } from '@/core/ChannelFederationService.js';
import { CustomEmojiService } from '@/core/CustomEmojiService.js';

export const NOTE_RESTRICTED_BY_ROLE_ERROR_ID = 'd4f7c1a8-3b9e-4e5a-8c2d-6f1a9b3e5c72';
export const NOTE_CANNOT_CHANGE_VISIBILITY_ERROR_ID = 'e7a14c29-9b3d-4f6a-8c5e-1d2f3a4b5c6d';
export const NOTE_CANNOT_TOGGLE_POLL_ERROR_ID = 'b5e7c9d1-4a28-4f3b-9e6c-2d1a0b8c7d6e';

const LOCAL_NARROW_RANK: Record<'public' | 'home' | 'followers', number> = {
	public: 3,
	home: 2,
	followers: 1,
};

export function canNarrowLocalNoteVisibility(
	current: MiNote['visibility'],
	next: MiNote['visibility'],
	channelId: MiNote['channelId'] | undefined,
): boolean {
	if (next === current) return true;
	if (current === 'specified' || next === 'specified') return false;
	if (channelId != null) return current === 'public' && next === 'home';
	return LOCAL_NARROW_RANK[next] < LOCAL_NARROW_RANK[current];
}

const VISIBILITY_BREADTH_RANK: Record<MiNote['visibility'], number> = {
	specified: 0,
	followers: 1,
	home: 2,
	public: 3,
};

export function isNarrowerNoteVisibility(
	current: MiNote['visibility'],
	next: MiNote['visibility'],
): boolean {
	return VISIBILITY_BREADTH_RANK[next] < VISIBILITY_BREADTH_RANK[current];
}

export function hasNarrowerNoteAudience(
	currentVisibility: MiNote['visibility'],
	currentVisibleUserIds: readonly MiUser['id'][],
	nextVisibility: MiNote['visibility'],
	nextVisibleUserIds: readonly MiUser['id'][],
	authorUserId?: MiUser['id'],
): boolean {
	if (isNarrowerNoteVisibility(currentVisibility, nextVisibility)) {
		return true;
	}
	if (currentVisibility === 'specified' && nextVisibility === 'specified') {
		const nextSet = new Set(nextVisibleUserIds);
		return currentVisibleUserIds.some(id => id !== authorUserId && !nextSet.has(id));
	}
	return false;
}

export function resolveEditedNoteVisibility(
	current: MiNote['visibility'],
	requested: MiNote['visibility'] | undefined,
	channelId: MiNote['channelId'] | undefined,
	isRemoteAuthor: boolean,
): MiNote['visibility'] {
	if (requested === undefined || requested === current) {
		return current;
	}
	if (canNarrowLocalNoteVisibility(current, requested, channelId)) {
		return requested;
	}
	if (!isRemoteAuthor || isNarrowerNoteVisibility(current, requested)) {
		throw new IdentifiableError(NOTE_CANNOT_CHANGE_VISIBILITY_ERROR_ID, 'Note visibility can only be narrowed.');
	}
	return current;
}

type NotificationType = 'reply' | 'renote' | 'quote' | 'mention' | 'edited';

class NotificationManager {
	private notifier: { id: MiUser['id']; };
	private note: MiNote;
	private queue: {
		target: MiLocalUser['id'];
		reason: NotificationType;
	}[];

	constructor(
		private mutingsRepository: MutingsRepository,
		private notificationService: NotificationService,
		notifier: { id: MiUser['id']; },
		note: MiNote,
	) {
		this.notifier = notifier;
		this.note = note;
		this.queue = [];
	}

	@bindThis
	public push(notifiee: MiLocalUser['id'], reason: NotificationType) {
		// 自分自身へは通知しない
		if (this.notifier.id === notifiee) return;

		const exist = this.queue.find(x => x.target === notifiee);

		if (exist) {
			// 「メンションされているかつ返信されている」場合は、メンションとしての通知ではなく返信としての通知にする
			if (reason !== 'mention') {
				exist.reason = reason;
			}
		} else {
			this.queue.push({
				reason: reason,
				target: notifiee,
			});
		}
	}

	@bindThis
	public async notify() {
		for (const x of this.queue) {
			if (x.reason === 'renote') {
				this.notificationService.createNotification(x.target, 'renote', {
					noteId: this.note.id,
					targetNoteId: this.note.renoteId!,
				}, this.notifier.id);
			} else {
				this.notificationService.createNotification(x.target, x.reason, {
					noteId: this.note.id,
				}, this.notifier.id);
			}
		}
	}
}

type MinimumUser = {
	id: MiUser['id'];
	host: MiUser['host'];
	username: MiUser['username'];
	uri: MiUser['uri'];
};

export type Option = {
	createdAt?: Date | null;
	name?: string | null;
	text?: string | null;
	reply?: MiNote | null;
	renote?: MiNote | null;
	files?: MiDriveFile[] | null;
	poll?: IPoll | null;
	localOnly?: boolean | null;
	reactionAcceptance?: MiNote['reactionAcceptance'];
	cw?: string | null;
	visibility?: string;
	visibleUsers?: MinimumUser[] | null;
	channel?: MiChannel | null;
	apMentions?: MinimumUser[] | null;
	apHashtags?: string[] | null;
	apEmojis?: string[] | null;
	uri?: string | null;
	url?: string | null;
	app?: MiApp | null;
	updatedAt?: Date | null;
	editcount?: boolean | null;
	processErrors?: string[] | null;
	mandatoryCW?: string | null;
	fileComments?: { fileId: string; comment: string | null }[];
	fileSensitives?: { fileId: string; isSensitive: boolean }[];
};

@Injectable()
export class NoteEditService implements OnApplicationShutdown {
	#shutdownController = new AbortController();

	constructor(
		@Inject(DI.config)
		private config: Config,

		@Inject(DI.meta)
		private meta: MiMeta,

		@Inject(DI.db)
		private db: DataSource,

		@Inject(DI.redisForTimelines)
		private redisForTimelines: Redis.Redis,

		@Inject(DI.usersRepository)
		private usersRepository: UsersRepository,

		@Inject(DI.notesRepository)
		private notesRepository: NotesRepository,

		@Inject(DI.mutingsRepository)
		private mutingsRepository: MutingsRepository,

		@Inject(DI.instancesRepository)
		private instancesRepository: InstancesRepository,

		@Inject(DI.userProfilesRepository)
		private userProfilesRepository: UserProfilesRepository,

		@Inject(DI.userListMembershipsRepository)
		private userListMembershipsRepository: UserListMembershipsRepository,

		@Inject(DI.channelsRepository)
		private channelsRepository: ChannelsRepository,

		@Inject(DI.noteThreadMutingsRepository)
		private noteThreadMutingsRepository: NoteThreadMutingsRepository,

		@Inject(DI.followingsRepository)
		private followingsRepository: FollowingsRepository,

		@Inject(DI.channelFollowingsRepository)
		private channelFollowingsRepository: ChannelFollowingsRepository,

		@Inject(DI.noteEditsRepository)
		private noteEditsRepository: NoteEditsRepository,

		@Inject(DI.pollsRepository)
		private pollsRepository: PollsRepository,

		@Inject(DI.noteReactionsRepository)
		private readonly noteReactionsRepository: NoteReactionsRepository,

		@Inject('queue:endedPollNotification')
		private readonly endedPollNotificationQueue: Queues['endedPollNotification'],

		private noteEntityService: NoteEntityService,
		private idService: IdService,
		private globalEventService: GlobalEventService,
		private queueService: QueueService,
		private fanoutTimelineService: FanoutTimelineService,
		private notificationService: NotificationService,
		private relayService: RelayService,
		private federatedInstanceService: FederatedInstanceService,
		private webhookService: UserWebhookService,
		private remoteUserResolveService: RemoteUserResolveService,
		private apDeliverManagerService: ApDeliverManagerService,
		private apRendererService: ApRendererService,
		private roleService: RoleService,
		private searchService: SearchService,
		private activeUsersChart: ActiveUsersChart,
		private instanceChart: InstanceChart,
		private utilityService: UtilityService,
		private userBlockingService: UserBlockingService,
		private cacheService: CacheService,
		private latestNoteService: LatestNoteService,
		private noteCreateService: NoteCreateService,
		private readonly timeService: TimeService,
		private readonly noteVisibilityService: NoteVisibilityService,
		private readonly collapsedQueueService: CollapsedQueueService,
		@Optional()
		private channelFederationService?: ChannelFederationService,
		@Optional()
		@Inject(DI.driveFilesRepository)
		private driveFilesRepository?: DriveFilesRepository,
		@Optional()
		@Inject(DI.pollVotesRepository)
		private pollVotesRepository?: PollVotesRepository,
		@Optional()
		private driveFileEntityService?: DriveFileEntityService,
		@Optional()
		private customEmojiService?: CustomEmojiService,
		@Optional()
		private noteDeleteService?: NoteDeleteService,
	) {
	}

	@bindThis
	public async edit(user: MiUser, editid: MiNote['id'], data: Option, silent = false): Promise<MiNote> {
		if (!editid) {
			throw new UnrecoverableError('edit failed: missing editid');
		}

		const oldNote = await this.notesRepository.findOneBy({
			id: editid,
		});

		if (oldNote == null) {
			throw new UnrecoverableError(`edit failed for ${editid}: missing oldnote`);
		}

		if (oldNote.userId !== user.id) {
			throw new UnrecoverableError(`edit failed for ${editid}: user is not the note author`);
		}

		if (oldNote.replyId) {
			data.reply = await this.notesRepository.findOneBy({ id: oldNote.replyId });
		} else {
			data.reply = undefined;
		}

		const requestedVisibility = data.visibility as MiNote['visibility'] | undefined;
		data.visibility = resolveEditedNoteVisibility(
			oldNote.visibility,
			requestedVisibility,
			oldNote.channelId,
			user.host != null,
		);
		if (user.host == null && data.poll !== undefined && oldNote.hasPoll !== (data.poll != null)) {
			throw new IdentifiableError(NOTE_CANNOT_TOGGLE_POLL_ERROR_ID, 'Cannot add or remove a poll when editing a note.');
		}
		data.localOnly = oldNote.localOnly;
		data.channel = oldNote.channelId
			? await this.channelsRepository.findOneBy({ id: oldNote.channelId })
			: null;
		if (user.host == null && oldNote.visibility === 'specified' && (!data.visibleUsers || data.visibleUsers.length === 0) && oldNote.visibleUserIds.length > 0) {
			data.visibleUsers = await this.usersRepository.findBy({ id: In(oldNote.visibleUserIds) });
		}

		if (data.updatedAt == null) data.updatedAt = this.timeService.date;
		if (data.visibility == null) data.visibility = 'public';
		if (data.localOnly == null) data.localOnly = false;
		if (data.channel != null) {
			if (data.visibility !== 'public' && data.visibility !== 'home') {
				data.visibility = 'home';
			}
			if (!data.channel.broadcastToPublicTimeline && data.visibility === 'public') {
				data.visibility = 'home';
			}
			data.visibleUsers = [];
			const canFederateChannel = this.channelFederationService?.isChannelFederatable(data.channel) ?? false;
			if (!canFederateChannel && user.host == null) {
				data.localOnly = true;
			}
		}

		if (data.visibility === 'public') {
			const sensitiveWords = this.meta.sensitiveWords;
			const sensitiveWordsTarget = data.cw ?? data.text ?? '';
			if (sensitiveWords.length > 0 && this.utilityService.isKeyWordIncluded([sensitiveWordsTarget, ...extractUrlsForKeyWordCheck(sensitiveWordsTarget)].join('\n'), sensitiveWords)) {
				data.visibility = 'home';
			} else if ((await this.roleService.getUserPolicies(user.id)).canPublicNote === false) {
				data.visibility = 'home';
			}
		}

		const hasProhibitedWords = this.noteCreateService.checkProhibitedWordsContain({
			cw: data.cw,
			text: data.text,
			pollChoices: data.poll?.choices,
		}, this.meta.prohibitedWords);

		if (hasProhibitedWords) {
			throw new IdentifiableError('689ee33f-f97c-479a-ac49-1b9f8140af99', 'Note contains prohibited words');
		}

		const inSilencedInstance = this.utilityService.isSilencedHost(this.meta.silencedHosts, user.host);

		if (data.visibility === 'public' && inSilencedInstance && user.host !== null) {
			data.visibility = 'home';
		}

		if (this.isRenote(data)) {
			if (isPureRenote(data.renote)) {
				throw new IdentifiableError('fd4cc33e-2a37-48dd-99cc-9b806eb2031a', 'Cannot renote a pure renote (boost)');
			}

			switch (data.renote.visibility) {
				case 'public':
					// public noteは無条件にrenote可能
					break;
				case 'home':
					// home noteはhome以下にrenote可能
					if (data.visibility === 'public') {
						data.visibility = 'home';
					}
					break;
				case 'followers':
					// 他人のfollowers noteはreject
					if (data.renote.userId !== user.id) {
						throw new IdentifiableError('be9529e9-fe72-4de0-ae43-0b363c4938af', 'Renote target is not public or home');
					}

					// Renote対象がfollowersならfollowersにする
					data.visibility = 'followers';
					break;
				case 'specified':
					// specified / direct noteはreject
					throw new IdentifiableError('be9529e9-fe72-4de0-ae43-0b363c4938af', 'Renote target is not public or home');
			}

			if (data.renote.userId !== user.id) {
				// Check local-only
				if (data.renote.localOnly && user.host != null) {
					throw new IdentifiableError('12e23cec-edd9-442b-aa48-9c21f0c3b215', 'Remote user cannot renote a local-only note');
				}

				// Check visibility
				const visibilityCheck = await this.noteVisibilityService.checkNoteVisibilityAsync(data.renote, user.id);
				if (!visibilityCheck.accessible) {
					throw new IdentifiableError('be9529e9-fe72-4de0-ae43-0b363c4938af', 'Cannot renote an invisible note');
				}

				// Check blocking
				if (await this.userBlockingService.checkBlocked(data.renote.userId, user.id)) {
					throw new IdentifiableError('b6352a84-e5cd-4b05-a26c-63437a6b98ba', 'Renote target is blocked');
				}
			}

			// Check for recursion
			if (data.renote.id === oldNote.id) {
				throw new IdentifiableError('33510210-8452-094c-6227-4a6c05d99f02', `edit failed for ${oldNote.id}: note cannot quote itself`);
			}
			for (let nextRenoteId = data.renote.renoteId; nextRenoteId != null;) {
				if (nextRenoteId === oldNote.id) {
					throw new IdentifiableError('ea93b7c2-3d6c-4e10-946b-00d50b1a75cb', `edit failed for ${oldNote.id}: note cannot quote a quote of itself`);
				}

				// TODO create something like threadId but for quotes, that way we don't need full recursion
				const next = await this.notesRepository.findOne({ where: { id: nextRenoteId }, select: { renoteId: true } });
				nextRenoteId = next?.renoteId ?? null;
			}
		}

		// Check quote permissions
		await this.noteCreateService.checkQuotePermissions(data, user);

		// 返信対象がpublicではないならhomeにする
		if (data.reply && data.reply.visibility !== 'public' && data.visibility === 'public') {
			data.visibility = 'home';
		}

		// ローカルのみをRenoteしたらローカルのみにする
		if (this.isRenote(data) && data.renote.localOnly) {
			data.localOnly = true;
		}

		// ローカルのみにリプライしたらローカルのみにする
		if (data.reply && data.reply.localOnly) {
			data.localOnly = true;
		}

		const maxTextLength = user.host == null
			? this.config.maxNoteLength
			: this.config.maxRemoteNoteLength;

		if (data.text) {
			if (data.text.length > maxTextLength) {
				data.text = data.text.slice(0, maxTextLength);
			}
			data.text = data.text.trim();
			if (data.text === '') {
				data.text = null;
			}
		}

		const maxCwLength = user.host == null
			? this.config.maxCwLength
			: this.config.maxRemoteCwLength;

		if (data.cw) {
			if (data.cw.length > maxCwLength) {
				data.cw = data.cw.slice(0, maxCwLength);
			}
			data.cw = data.cw.trim();
			if (data.cw === '') {
				data.cw = null;
			}
		}

		let tags = data.apHashtags;
		let emojis = data.apEmojis;
		let mentionedUsers = data.apMentions;

		// Parse MFM if needed
		if (!tags || !emojis || !mentionedUsers) {
			const tokens = data.text ? mfm.parse(data.text) : [];
			const cwTokens = data.cw ? mfm.parse(data.cw) : [];
			const choiceTokens = data.poll && data.poll.choices
				? concat(data.poll.choices.map(choice => mfm.parse(choice)))
				: [];

			const combinedTokens = tokens.concat(cwTokens).concat(choiceTokens);

			tags = data.apHashtags ?? extractHashtags(combinedTokens);

			emojis = data.apEmojis ?? extractCustomEmojisFromMfm(combinedTokens);

			mentionedUsers = data.apMentions ?? await this.noteCreateService.extractMentionedUsers(user, combinedTokens);
		}

		// if the host is media-silenced, custom emojis are not allowed
		if (this.utilityService.isMediaSilencedHost(this.meta.mediaSilencedHosts, user.host)) emojis = [];

		tags = tags.filter(tag => Array.from(tag).length <= 128).splice(0, 32);

		if (data.reply && (user.id !== data.reply.userId) && !mentionedUsers.some(u => u.id === data.reply!.userId)) {
			mentionedUsers.push(await this.cacheService.findUserById(data.reply.userId));
		}

		if (data.visibility === 'specified') {
			if (data.visibleUsers == null) throw new Error('invalid param');

			for (const u of data.visibleUsers) {
				if (!mentionedUsers.some(x => x.id === u.id)) {
					mentionedUsers.push(u);
				}
			}
		}

		if (mentionedUsers.length > 0 && mentionedUsers.length > (await this.roleService.getUserPolicies(user.id)).mentionLimit) {
			throw new IdentifiableError('9f466dab-c856-48cd-9e65-ff90ff750580', 'Note contains too many mentions');
		}

		const update: Partial<MiNote> = {};
		if (data.text !== undefined && data.text !== oldNote.text) {
			update.text = data.text;
		}
		if (data.cw !== undefined && data.cw !== oldNote.cw) {
			update.cw = data.cw;
		}
		if (data.poll !== undefined && oldNote.hasPoll !== !!data.poll) {
			update.hasPoll = !!data.poll;
		}
		if (data.mandatoryCW !== undefined && oldNote.mandatoryCW !== data.mandatoryCW) {
			update.mandatoryCW = data.mandatoryCW;
		}

		const nextFileIds = data.files ? data.files.map(file => file.id) : oldNote.fileIds;
		const filesChanged = data.files !== undefined && (
			nextFileIds.length !== oldNote.fileIds.length ||
			nextFileIds.some((id, idx) => id !== oldNote.fileIds[idx])
		);
		const preTxVisibility = data.visibility as MiNote['visibility'];
		const visibilityChanged = preTxVisibility !== oldNote.visibility;
		if (visibilityChanged) {
			update.visibility = preTxVisibility;
		}
		const nextVisibleUserIds = preTxVisibility === 'specified'
			? (data.visibleUsers ? data.visibleUsers.map(u => u.id) : [])
			: [];
		const visibleUsersChanged = preTxVisibility === 'specified'
			? (nextVisibleUserIds.length !== oldNote.visibleUserIds.length || nextVisibleUserIds.some((id, idx) => id !== oldNote.visibleUserIds[idx]))
			: oldNote.visibleUserIds.length > 0;
		if (visibleUsersChanged) {
			update.visibleUserIds = nextVisibleUserIds;
		}

		const changedFileComments = data.fileComments ?? [];
		const changedFileSensitives = data.fileSensitives ?? [];
		const fileMetaChanged = changedFileComments.length > 0 || changedFileSensitives.length > 0;
		if (changedFileSensitives.some(e => !e.isSensitive) && user.host == null) {
			if ((await this.roleService.getUserPolicies(user.id)).alwaysMarkNsfw) {
				throw new IdentifiableError(NOTE_RESTRICTED_BY_ROLE_ERROR_ID, 'Restricted by role policy.');
			}
		}

		const oldPoll = await this.pollsRepository.findOneBy({ noteId: oldNote.id });
		const oldPollChoices = oldPoll?.choices ?? [];
		const newPollChoices = data.poll?.choices ?? [];
		const oldExpiresMs = oldPoll?.expiresAt ? oldPoll.expiresAt.getTime() : null;
		const newExpiresMs = data.poll?.expiresAt ? new Date(data.poll.expiresAt).getTime() : null;
		const pollChoicesOrMultipleChanged = data.poll !== undefined && (
			Boolean(oldPoll) !== Boolean(data.poll) ||
			(oldPoll != null && data.poll != null && (
				oldPoll.multiple !== data.poll.multiple ||
				oldPollChoices.length !== newPollChoices.length ||
				oldPollChoices.some((c, i) => c !== newPollChoices[i])
			))
		);
		const pollDeadlineChanged = data.poll !== undefined && oldPoll != null && data.poll != null && oldExpiresMs !== newExpiresMs;
		const pollChanged = pollChoicesOrMultipleChanged || pollDeadlineChanged;

		if (Object.keys(update).length > 0 || filesChanged || pollChanged || fileMetaChanged) {
			const updatedDriveFileIds = new Set<string>();
			const {
				edited,
				nextPollForStream,
				txPreviousVisibility,
				txVisibilityChanged,
				txPollChoicesOrMultipleChanged,
				txRemovedSpecifiedUserIds,
			} = await this.db.transaction(async transactionalEntityManager => {
				let txPoll: MiPoll | null = null;
				const noteRepo = transactionalEntityManager.getRepository(MiNote);
				const pollRepo = transactionalEntityManager.getRepository(MiPoll);
				const pollVoteRepo = transactionalEntityManager.getRepository(MiPollVote);
				const editRepo = transactionalEntityManager.getRepository(NoteEdit);
				const fileRepo = transactionalEntityManager.getRepository(MiDriveFile);

				const lockedNote = await noteRepo.createQueryBuilder('note')
					.setLock('for_no_key_update')
					.where('note.id = :id', { id: oldNote.id })
					.getOne();
				if (lockedNote == null) {
					throw new UnrecoverableError(`edit failed for ${editid}: missing oldnote`);
				}
				let lockedNextVisibility = resolveEditedNoteVisibility(
					lockedNote.visibility,
					requestedVisibility,
					lockedNote.channelId,
					user.host != null,
				);
				if (isNarrowerNoteVisibility(lockedNextVisibility, preTxVisibility)) {
					lockedNextVisibility = preTxVisibility;
				}
				if (
					isNarrowerNoteVisibility(lockedNote.visibility, lockedNextVisibility)
					&& !canNarrowLocalNoteVisibility(lockedNote.visibility, lockedNextVisibility, lockedNote.channelId)
				) {
					throw new IdentifiableError(NOTE_CANNOT_CHANGE_VISIBILITY_ERROR_ID, 'Note visibility can only be narrowed.');
				}
				data.visibility = lockedNextVisibility;
				const lockedVisibilityChanged = lockedNextVisibility !== lockedNote.visibility;

				const lockedPoll = lockedNote.hasPoll
					? await pollRepo.createQueryBuilder('poll')
						.setLock('pessimistic_write')
						.where('poll.noteId = :noteId', { noteId: lockedNote.id })
						.getOne()
					: null;

				if (user.host == null && data.poll !== undefined && lockedNote.hasPoll !== (data.poll != null)) {
					throw new IdentifiableError(NOTE_CANNOT_TOGGLE_POLL_ERROR_ID, 'Cannot add or remove a poll when editing a note.');
				}

				const lockedPollChoices = lockedPoll?.choices ?? [];
				const lockedExpiresMs = lockedPoll?.expiresAt ? lockedPoll.expiresAt.getTime() : null;
				const lockedPollChoicesOrMultipleChanged = data.poll !== undefined && (
					Boolean(lockedPoll) !== Boolean(data.poll) ||
					(lockedPoll != null && data.poll != null && (
						lockedPoll.multiple !== data.poll.multiple ||
						lockedPollChoices.length !== newPollChoices.length ||
						lockedPollChoices.some((c, i) => c !== newPollChoices[i])
					))
				);
				const lockedPollDeadlineChanged = data.poll !== undefined && lockedPoll != null && data.poll != null && lockedExpiresMs !== newExpiresMs;
				const lockedPollChanged = lockedPollChoicesOrMultipleChanged || lockedPollDeadlineChanged;

				const exists = await editRepo.findOneBy({ noteId: lockedNote.id });
				let pollSnapshot: NoteEdit['poll'] = null;
				if (lockedPoll != null) {
					let totalVoters: number | undefined;
					if (lockedPoll.multiple && pollVoteRepo) {
						const row = await pollVoteRepo.createQueryBuilder('vote')
							.select('COUNT(DISTINCT vote."userId")', 'count')
							.where('vote."noteId" = :noteId', { noteId: lockedNote.id })
							.getRawOne<{ count: string | number }>();
						if (row != null) totalVoters = Number(row.count);
					}
					pollSnapshot = {
						choices: [...lockedPoll.choices],
						votes: [...lockedPoll.votes],
						multiple: lockedPoll.multiple,
						expiresAt: lockedPoll.expiresAt ? lockedPoll.expiresAt.toISOString() : null,
						...(totalVoters !== undefined ? { totalVoters } : {}),
					};
				}

				const emojiUrls = lockedNote.emojis.length > 0 && this.customEmojiService
					? await this.customEmojiService.populateEmojis(lockedNote.emojis, lockedNote.userHost ?? this.config.host)
					: null;

				await editRepo.insert({
					id: this.idService.gen(),
					userId: lockedNote.userId,
					noteId: lockedNote.id,
					renoteId: lockedNote.renoteId,
					replyId: lockedNote.replyId,
					visibility: lockedNote.visibility,
					text: lockedNote.text || undefined,
					newText: update.text || undefined,
					cw: lockedNote.cw || undefined,
					newCw: update.cw || undefined,
					fileIds: lockedNote.fileIds,
					oldDate: exists ? lockedNote.updatedAt as Date : this.idService.parse(lockedNote.id).date,
					updatedAt: this.timeService.date,
					hasPoll: lockedPoll != null,
					poll: pollSnapshot,
					emojiUrls: emojiUrls && Object.keys(emojiUrls).length > 0 ? emojiUrls : null,
				});

				for (const item of changedFileComments) {
					await fileRepo.update({ id: item.fileId, userId: user.id }, { comment: item.comment });
					updatedDriveFileIds.add(item.fileId);
				}
				for (const item of changedFileSensitives) {
					await fileRepo.update({ id: item.fileId, userId: user.id }, { isSensitive: item.isSensitive });
					updatedDriveFileIds.add(item.fileId);
				}

				const note = new MiNote({
					id: lockedNote.id,
					updatedAt: data.updatedAt ? data.updatedAt : this.timeService.date,
					fileIds: data.files ? data.files.map(file => file.id) : lockedNote.fileIds,
					replyId: lockedNote.replyId,
					renoteId: data.renote !== undefined ? (data.renote ? data.renote.id : null) : lockedNote.renoteId,
					channelId: data.channel ? data.channel.id : null,
					threadId: data.reply
						? data.reply.threadId
							? data.reply.threadId
							: data.reply.id
						: null,
					name: data.name !== undefined ? data.name : lockedNote.name,
					text: data.text !== undefined ? data.text : lockedNote.text,
					hasPoll: data.poll !== undefined ? data.poll != null : lockedNote.hasPoll,
					cw: data.cw !== undefined ? (data.cw ?? null) : lockedNote.cw,
					tags: tags.map(tag => normalizeForSearch(tag)),
					emojis,
					reactions: lockedNote.reactions,
					userId: user.id,
					localOnly: data.localOnly!,
					reactionAcceptance: data.reactionAcceptance !== undefined ? data.reactionAcceptance : lockedNote.reactionAcceptance,
					visibility: data.visibility as any,
					visibleUserIds: data.visibility === 'specified'
						? data.visibleUsers
							? data.visibleUsers.map(u => u.id)
							: []
						: [],
					attachedFileTypes: data.files ? data.files.map(file => file.type) : lockedNote.attachedFileTypes,
					replyUserId: data.reply ? data.reply.userId : null,
					replyUserHost: data.reply ? data.reply.userHost : null,
					renoteUserId: data.renote !== undefined ? (data.renote ? data.renote.userId : null) : lockedNote.renoteUserId,
					renoteUserHost: data.renote !== undefined ? (data.renote ? data.renote.userHost : null) : lockedNote.renoteUserHost,
					userHost: user.host,
					reactionAndUserPairCache: lockedNote.reactionAndUserPairCache,
					mandatoryCW: data.mandatoryCW !== undefined ? data.mandatoryCW : lockedNote.mandatoryCW,
				});

				if (data.uri != null && data.uri !== lockedNote.uri) note.uri = data.uri;
				if (data.url != null) note.url = data.url;
				if (data.processErrors !== undefined) note.processErrors = data.processErrors;

				if (mentionedUsers.length > 0) {
					note.mentions = mentionedUsers.map(u => u.id);
					const profiles = new Map(await this.cacheService.userProfileCache.fetchMany(note.mentions));
					note.mentionedRemoteUsers = JSON.stringify(mentionedUsers.filter(u => isRemoteUser(u)).map(u => {
						const profile = profiles.get(u.id);
						const url = profile != null ? profile.url : null;
						return {
							uri: u.uri,
							url: url ?? undefined,
							username: u.username,
							host: u.host,
						} as IMentionedRemoteUsers[0];
					}));
				} else {
					note.mentions = [];
					note.mentionedRemoteUsers = '[]';
				}

				await noteRepo.update(lockedNote.id, note);

				if (lockedPollChanged) {
					if (data.poll) {
						const nextExpiresAt = data.poll.expiresAt ? new Date(data.poll.expiresAt) : null;
						const nextVotes = (!lockedPollChoicesOrMultipleChanged && lockedPoll != null)
							? lockedPoll.votes
							: new Array(data.poll.choices.length).fill(0);
						if (lockedPollChoicesOrMultipleChanged && lockedPoll != null) {
							await pollVoteRepo.delete({ noteId: lockedNote.id });
						}
						const poll = new MiPoll({
							noteId: note.id,
							choices: data.poll.choices,
							expiresAt: nextExpiresAt,
							multiple: data.poll.multiple,
							votes: nextVotes,
							noteVisibility: note.visibility,
							userId: user.id,
							userHost: user.host,
							channelId: data.channel?.id ?? null,
						});
						if (lockedPoll) {
							await pollRepo.update({ noteId: lockedPoll.noteId }, poll);
						} else {
							await pollRepo.insert(poll);
						}
						txPoll = poll;
					} else if (lockedPoll) {
						await pollVoteRepo.delete({ noteId: lockedNote.id });
						await pollRepo.delete({ noteId: lockedPoll.noteId });
					}
				} else if (lockedVisibilityChanged && lockedPoll != null) {
					await pollRepo.update({ noteId: lockedPoll.noteId }, { noteVisibility: note.visibility });
					txPoll = lockedPoll;
				} else if (lockedPoll != null) {
					txPoll = lockedPoll;
				}

				const removedSpecifiedUserIds = lockedNote.visibility === 'specified'
					? lockedNote.visibleUserIds.filter(id => id !== lockedNote.userId && !note.visibleUserIds.includes(id))
					: [];

				return {
					edited: await noteRepo.findOneByOrFail({ id: note.id }),
					nextPollForStream: txPoll,
					txPreviousVisibility: lockedNote.visibility,
					txVisibilityChanged: lockedVisibilityChanged,
					txPollChoicesOrMultipleChanged: lockedPollChoicesOrMultipleChanged,
					txRemovedSpecifiedUserIds: removedSpecifiedUserIds,
				};
			});

			if (updatedDriveFileIds.size > 0 && this.driveFileEntityService) {
				const packedMap = await this.driveFileEntityService.packManyByIdsMap([...updatedDriveFileIds]);
				for (const packedFile of packedMap.values()) {
					if (packedFile != null) {
						await this.globalEventService.publishDriveStream(user.id, 'fileUpdated', packedFile);
					}
				}
			}

			if (txVisibilityChanged) {
				await this.handleVisibilityNarrowed(edited, txPreviousVisibility);
			}

			if (txRemovedSpecifiedUserIds.length > 0) {
				await Promise.all(
					txRemovedSpecifiedUserIds.flatMap(removedId => [
						this.fanoutTimelineService.remove(`homeTimeline:${removedId}`, edited.id),
						this.fanoutTimelineService.remove(`homeTimelineWithFiles:${removedId}`, edited.id),
					]),
				);
			}

			if (!silent) {
				const packedFiles = edited.fileIds.length > 0 && this.driveFileEntityService
					? await this.driveFileEntityService.packManyByIdsMap(edited.fileIds).then(m => edited.fileIds.map(id => m.get(id)).filter((f): f is NonNullable<typeof f> => f != null))
					: [];
				const streamEmojis = edited.emojis.length > 0 && this.customEmojiService
					? await this.customEmojiService.populateEmojis(edited.emojis, edited.userHost ?? this.config.host)
					: undefined;
				await this.globalEventService.publishNoteStream(edited.id, 'updated', {
					id: edited.id,
					userId: edited.userId,
					userHost: edited.userHost,
					channelId: edited.channelId,
					visibility: edited.visibility,
					previousVisibility: txPreviousVisibility,
					visibleUserIds: edited.visibleUserIds,
					mentions: edited.mentions,
					replyUserId: edited.replyUserId,
					body: {
						cw: edited.cw,
						text: edited.text ?? '',
						updatedAt: (edited.updatedAt ?? this.timeService.date).toISOString(),
						visibility: edited.visibility,
						fileIds: edited.fileIds,
						files: packedFiles,
						...(edited.tags.length > 0 ? { tags: edited.tags } : {}),
						...(streamEmojis && Object.keys(streamEmojis).length > 0 ? { emojis: streamEmojis } : {}),
						...(edited.hasPoll && nextPollForStream != null ? {
							poll: {
								expiresAt: nextPollForStream.expiresAt ? nextPollForStream.expiresAt.toISOString() : null,
								multiple: nextPollForStream.multiple,
								choices: nextPollForStream.choices.map((c, idx) => ({
									isVoted: false,
									text: c,
									votes: nextPollForStream!.votes[idx] ?? 0,
								})),
							},
							pollVotesReset: txPollChoicesOrMultipleChanged,
						} : {}),
					},
				});
			}

			await this.queueService.createPostNoteJob(edited.id, silent, 'edit');

			return edited;
		} else {
			return oldNote;
		}
	}

	@bindThis
	private async handleVisibilityNarrowed(note: MiNote, previousVisibility: MiNote['visibility']): Promise<void> {
		if (note.visibility !== 'public' && note.visibility !== 'home') {
			await this.searchService.unindexNote(note);
		}
		if (previousVisibility === 'public' && note.visibility !== 'public') {
			await Promise.all([
				this.fanoutTimelineService.remove('localTimeline', note.id),
				this.fanoutTimelineService.remove('localTimelineWithFiles', note.id),
				this.fanoutTimelineService.remove('localTimelineWithReplies', note.id),
				...(note.replyUserId ? [this.fanoutTimelineService.remove(`localTimelineWithReplyTo:${note.replyUserId}`, note.id)] : []),
			]);
		}
		if (note.visibility === 'followers' || note.visibility === 'specified') {
			const pureRenotes = await this.notesRepository.createQueryBuilder('renote')
				.where('renote.renoteId = :noteId', { noteId: note.id })
				.andWhere('renote.text IS NULL')
				.andWhere('renote.cw IS NULL')
				.andWhere('renote.replyId IS NULL')
				.andWhere('renote.hasPoll = FALSE')
				.andWhere('renote.fileIds = \'{}\'')
				.getMany();
			const unauthorized = pureRenotes.filter(r => (
				note.visibility === 'specified'
				|| r.userId !== note.userId
				|| r.visibility !== 'followers'
				|| r.channelId != null
			));
			if (unauthorized.length > 0 && this.noteDeleteService) {
				const authorIds = [...new Set(unauthorized.map(r => r.userId))];
				const authors = await this.cacheService.findUsersById(authorIds);
				await Promise.all(unauthorized.map(r => {
					const author = authors.get(r.userId);
					if (!author) return Promise.resolve();
					return this.noteDeleteService!.delete(author, r);
				}));
			}
			const nonFollowers = await this.userListMembershipsRepository.find({
				where: { userId: note.userId },
				select: { userListId: true, userListUserId: true },
			});
			const followerIds = new Set(
				(await this.followingsRepository.find({
					where: { followeeId: note.userId, followerHost: IsNull() },
					select: { followerId: true },
				})).map(f => f.followerId),
			);
			await Promise.all(
				nonFollowers
					.filter(m => m.userListUserId !== note.userId && !followerIds.has(m.userListUserId))
					.flatMap(m => [
						this.fanoutTimelineService.remove(`userListTimeline:${m.userListId}`, note.id),
						this.fanoutTimelineService.remove(`userListTimelineWithFiles:${m.userListId}`, note.id),
					]),
			);
		}
	}

	@bindThis
	public async postNoteEdited(note: MiNote, user: MiUser, data: MiNote & { poll: MiPoll | null }, silent: boolean, mentionedUsers: MinimumUser[]) {
		// Register host
		if (this.meta.enableStatsForFederatedInstances) {
			if (isRemoteUser(user)) {
				this.federatedInstanceService.fetchOrRegister(user.host).then(async i => {
					if (note.renote && note.text || !note.renote) {
						this.collapsedQueueService.updateInstanceQueue.enqueue(i.id, { notesCountDelta: 1 });
					}
					if (this.meta.enableChartsForFederatedInstances) {
						this.instanceChart.updateNote(i.host, note, true);
					}
				});
			}
		}

		this.collapsedQueueService.updateUserQueue.enqueue(user.id, { updatedAt: this.timeService.date });

		// ハッシュタグ更新
		await this.pushToTl(note, user);

		if (data.poll && data.poll.expiresAt) {
			const delay = Math.max(0, data.poll.expiresAt.getTime() - this.timeService.now);
			await this.endedPollNotificationQueue.remove(`pollEnd_${note.id}`);
			await this.endedPollNotificationQueue.add(note.id, {
				noteId: note.id,
				expiresAt: data.poll.expiresAt.getTime(),
			}, {
				jobId: `pollEnd_${note.id}`,
				delay,
				removeOnComplete: true,
			});
		}

		if (!silent) {
			const noteObj = await this.noteEntityService.pack(note, null, { skipHide: true, withReactionAndUserPairCache: true });

			await this.roleService.addNoteToRoleTimeline(noteObj);

			await this.webhookService.enqueueUserWebhook(user.id, 'note', { note: noteObj });

			const nm = new NotificationManager(this.mutingsRepository, this.notificationService, user, note);

			// If has in reply to note
			if (data.reply) {
				// 通知
				if (data.reply.userHost === null && shouldUserBeToldAboutNote(data.reply.userId, note)) {
					const threadId = data.reply.threadId ?? data.reply.id;

					const [
						isThreadMuted,
						relationship,
					] = await Promise.all([
						this.cacheService.threadMutingsCache.fetch(data.reply.userId).then(ms => ms.has(threadId)),
						this.cacheService.getUserRelation(data.reply.userId, note.userId),
					]);

					if (!isThreadMuted && !relationship.isMuting) {
						nm.push(data.reply.userId, 'edited');
						this.globalEventService.publishMainStream(data.reply.userId, 'edited', noteObj);
						await this.webhookService.enqueueUserWebhook(data.reply.userId, 'reply', { note: noteObj });
					}
				}
			}

			await nm.notify();

			//#region AP deliver
			if (!data.localOnly && isLocalUser(user)) {
				{
					const noteActivity = await this.apRendererService.renderNoteOrRenoteActivity(note, user, { renote: data.renote });
					const dm = this.apDeliverManagerService.createDeliverManager(user, noteActivity);

					// メンションされたリモートユーザーに配送
					for (const u of mentionedUsers.filter(u => isRemoteUser(u) && shouldUserBeToldAboutNote(u.id, note))) {
						dm.addDirectRecipe(u as MiRemoteUser);
					}

					// 投稿がリプライかつ投稿者がローカルユーザーかつリプライ先の投稿の投稿者がリモートユーザーなら配送
					if (data.reply && data.reply.userHost !== null && shouldUserBeToldAboutNote(data.reply.userId, note)) {
						const u = await this.cacheService.findOptionalUserById(data.reply.userId);
						if (u && isRemoteUser(u)) dm.addDirectRecipe(u);
					}

					if (this.isRenote(data) && note.visibility !== 'followers' && data.renote.userHost !== null && shouldUserBeToldAboutNote(data.renote.userId, note)) {
						const u = await this.cacheService.findOptionalUserById(data.renote.userId);
						if (u && isRemoteUser(u)) dm.addDirectRecipe(u);
					}

					// フォロワーに配送
					if (['public', 'home', 'followers'].includes(note.visibility) && (note.channelId == null || note.visibility === 'public')) {
						dm.addFollowersRecipe();
					}
					if (note.channelId != null && (note.visibility === 'public' || note.visibility === 'home') && this.channelFederationService) {
						dm.addInboxes(await this.channelFederationService.collectFederatedChannelInboxes(note.channelId));
					}

					if (['public', 'home'].includes(note.visibility)) {
						// Send edit event to all users who replied to, renoted, or reacted to a note.
						const rawUsers = await Promise.all([
							this.notesRepository.createQueryBuilder('note')
								.select('note.userId', 'userId')
								.where({ replyId: note.id, userId: Not(note.userId), userHost: Not(IsNull()) })
								.distinct()
								.getRawMany<{ userId: string }>(),
							this.notesRepository.createQueryBuilder('note')
								.select('note.userId', 'userId')
								.where({ renoteId: note.id, userId: Not(note.userId), userHost: Not(IsNull()) })
								.distinct()
								.getRawMany<{ userId: string }>(),
							this.noteReactionsRepository.createQueryBuilder('reaction')
								.select('reaction.userId', 'userId')
								.where({ noteId: note.id, userId: Not(note.userId) })
								.innerJoin('reaction.user', 'user')
								.andWhere('user.host IS NOT NULL')
								.distinct()
								.getRawMany<{ userId: string }>(),
						]);

						const allUserIds = rawUsers.flatMap(users => users.map(u => u.userId));
						const uniqueUserIds = new Set(allUserIds);
						const allUsers = await this.cacheService.findUsersById(uniqueUserIds);

						for (const u of allUsers.values()) {
							// User was verified to be remote by checking
							// whether host IS NOT NULL in SQL query.
							dm.addDirectRecipe(u as MiRemoteUser);
						}
					}

					await dm.execute();

					if (['public'].includes(note.visibility)) {
						await this.relayService.deliverToRelays(user, noteActivity);
					}
				}
			}
			//#endregion
		}

		if (data.channel) {
			await this.channelsRepository.increment({ id: data.channel.id }, 'notesCount', 1);
			await this.channelsRepository.update(data.channel.id, {
				lastNotedAt: this.timeService.date,
			});

			this.notesRepository.countBy({
				userId: user.id,
				channelId: data.channel.id,
			}).then(count => {
				// この処理が行われるのはノート作成後なので、ノートが一つしかなかったら最初の投稿だと判断できる
				// TODO: とはいえノートを削除して何回も投稿すればその分だけインクリメントされる雑さもあるのでどうにかしたい
				if (count === 1) {
					this.channelsRepository.increment({ id: data.channel!.id }, 'usersCount', 1);
				}
			});
		}

		// Update the Latest Note index / following feed
		await this.latestNoteService.handleUpdatedNoteDeferred(note);

		// Register to search database
		if (!user.noindex) await this.index(note);
	}

	@bindThis
	private isRenote(note: Option): note is Option & { renote: MiNote } {
		return note.renote != null;
	}

	@bindThis
	private isQuote(note: Option & { renote: MiNote }): note is Option & { renote: MiNote } & (
		{ text: string } | { cw: string } | { reply: MiNote } | { poll: IPoll } | { files: MiDriveFile[] }
	) {
		// NOTE: SYNC WITH misc/is-quote.ts
		return note.text != null ||
			note.reply != null ||
			note.cw != null ||
			note.poll != null ||
			(note.files != null && note.files.length > 0);
	}

	@bindThis
	private async index(note: MiNote) {
		if (note.text == null && note.cw == null) return;

		await this.searchService.indexNote(note);
	}

	@bindThis
	private async pushToTl(note: MiNote, user: { id: MiUser['id']; host: MiUser['host']; }) {
		if (!this.meta.enableFanoutTimeline) return;

		const r = this.redisForTimelines.pipeline();
		const pushDeduped = async (tl: Parameters<FanoutTimelineService['push']>[0], maxlen: number) => {
			r.lrem('list:' + tl, 0, note.id);
			await this.fanoutTimelineService.push(tl, note.id, maxlen, r);
		};
		const syncWithFiles = async (tl: Parameters<FanoutTimelineService['push']>[0], maxlen: number) => {
			r.lrem('list:' + tl, 0, note.id);
			if (note.fileIds.length > 0) {
				await this.fanoutTimelineService.push(tl, note.id, maxlen, r);
			}
		};

		if (note.channelId) {
			await pushDeduped(`channelTimeline:${note.channelId}`, this.config.perChannelMaxNoteCacheCount);

			await pushDeduped(`userTimelineWithChannel:${user.id}`, note.userHost == null ? this.meta.perLocalUserUserTimelineCacheMax : this.meta.perRemoteUserUserTimelineCacheMax);

			const broadcastPublic = note.visibility === 'public';
			const [channelFollowings, authorFollowings] = await Promise.all([
				this.channelFollowingsRepository.createQueryBuilder('cf')
					.innerJoin('user', 'u', 'u.id = cf."followerId"')
					.select('cf."followerId"', 'followerId')
					.where('cf."followeeId" = :channelId', { channelId: note.channelId })
					.andWhere('u.host IS NULL')
					.getRawMany<{ followerId: string }>(),
				broadcastPublic
					? this.followingsRepository.find({
						where: {
							followeeId: user.id,
							followerHost: IsNull(),
							isFollowerHibernated: false,
						},
						select: {
							followerId: true,
							withReplies: true,
						},
					})
					: Promise.resolve([]),
			]);

			const targetHomeIds = new Set<string>(channelFollowings.map(cf => cf.followerId));
			if (broadcastPublic) {
				if (note.userHost == null) targetHomeIds.add(user.id);
				for (const f of authorFollowings) {
					if (isReply(note, f.followerId) && !f.withReplies) continue;
					targetHomeIds.add(f.followerId);
				}
				if (note.userHost == null) {
					if (isReply(note)) {
						await pushDeduped('localTimelineWithReplies', 300);
						if (note.replyUserHost == null) {
							await pushDeduped(`localTimelineWithReplyTo:${note.replyUserId}`, 300 / 10);
						}
					} else {
						await pushDeduped('localTimeline', 1000);
						await syncWithFiles('localTimelineWithFiles', 500);
					}
				}
			}

			for (const uid of targetHomeIds) {
				await pushDeduped(`homeTimeline:${uid}`, this.meta.perUserHomeTimelineCacheMax);
				await syncWithFiles(`homeTimelineWithFiles:${uid}`, this.meta.perUserHomeTimelineCacheMax / 2);
			}
		} else {
			// TODO: キャッシュ？
			// eslint-disable-next-line prefer-const
			let [followings, userListMemberships] = await Promise.all([
				this.followingsRepository.find({
					where: {
						followeeId: user.id,
						followerHost: IsNull(),
						isFollowerHibernated: false,
					},
					select: {
						followerId: true,
						withReplies: true,
					},
				}),
				this.cacheService.userListMembershipsCache.fetch(user.id).then(ms => ms.values().toArray()),
			]);

			if (note.visibility === 'followers') {
				// TODO: 重そうだから何とかしたい Set 使う？
				userListMemberships = userListMemberships.filter(x => x.userListUserId === user.id || followings.some(f => f.followerId === x.userListUserId));
			}

			// TODO: あまりにも数が多いと redisPipeline.exec に失敗する(理由は不明)ため、3万件程度を目安に分割して実行するようにする
			for (const following of followings) {
				// 基本的にvisibleUserIdsには自身のidが含まれている前提であること
				if (note.visibility === 'specified' && !note.visibleUserIds.some(v => v === following.followerId)) continue;

				// 「自分自身への返信 or そのフォロワーへの返信」のどちらでもない場合
				if (isReply(note, following.followerId)) {
					if (!following.withReplies) continue;
				}

				await pushDeduped(`homeTimeline:${following.followerId}`, this.meta.perUserHomeTimelineCacheMax);
				await syncWithFiles(`homeTimelineWithFiles:${following.followerId}`, this.meta.perUserHomeTimelineCacheMax / 2);
			}

			for (const userListMembership of userListMemberships) {
				// ダイレクトのとき、そのリストが対象外のユーザーの場合
				if (
					note.visibility === 'specified' &&
					note.userId !== userListMembership.userListUserId &&
					!note.visibleUserIds.some(v => v === userListMembership.userListUserId)
				) continue;

				// 「自分自身への返信 or そのリストの作成者への返信」のどちらでもない場合
				if (isReply(note, userListMembership.userListUserId)) {
					if (!userListMembership.withReplies) continue;
				}

				await pushDeduped(`userListTimeline:${userListMembership.userListId}`, this.meta.perUserListTimelineCacheMax);
				await syncWithFiles(`userListTimelineWithFiles:${userListMembership.userListId}`, this.meta.perUserListTimelineCacheMax / 2);
			}

			// 自分自身のHTL
			if (note.userHost == null) {
				if (note.visibility !== 'specified' || !note.visibleUserIds.some(v => v === user.id)) {
					await pushDeduped(`homeTimeline:${user.id}`, this.meta.perUserHomeTimelineCacheMax);
					await syncWithFiles(`homeTimelineWithFiles:${user.id}`, this.meta.perUserHomeTimelineCacheMax / 2);
				}
			}

			// 自分自身以外への返信
			if (isReply(note)) {
				await pushDeduped(`userTimelineWithReplies:${user.id}`, note.userHost == null ? this.meta.perLocalUserUserTimelineCacheMax : this.meta.perRemoteUserUserTimelineCacheMax);

				if (note.visibility === 'public' && note.userHost == null) {
					await pushDeduped('localTimelineWithReplies', 300);
					if (note.replyUserHost == null) {
						await pushDeduped(`localTimelineWithReplyTo:${note.replyUserId}`, 300 / 10);
					}
				}
			} else {
				await pushDeduped(`userTimeline:${user.id}`, note.userHost == null ? this.meta.perLocalUserUserTimelineCacheMax : this.meta.perRemoteUserUserTimelineCacheMax);
				await syncWithFiles(`userTimelineWithFiles:${user.id}`, note.userHost == null ? this.meta.perLocalUserUserTimelineCacheMax / 2 : this.meta.perRemoteUserUserTimelineCacheMax / 2);

				if (note.visibility === 'public' && note.userHost == null) {
					await pushDeduped('localTimeline', 1000);
					await syncWithFiles('localTimelineWithFiles', 500);
				}
			}

			// checkHibernation moved to HibernateUsersProcessorService
		}

		await r.exec();
	}

	// checkHibernation moved to HibernateUsersProcessorService

	@bindThis
	public async dispose(): Promise<void> {
		this.#shutdownController.abort();
	}

	@bindThis
	public async onApplicationShutdown(signal?: string | undefined): Promise<void> {
		await this.dispose();
	}
}
