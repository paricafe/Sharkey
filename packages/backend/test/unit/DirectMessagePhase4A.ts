/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { describe, expect, jest, test } from '@jest/globals';
import {
	canTokenReadDirectMessages,
	getDirectMessageConversationKey,
	getDirectMessageParticipantIds,
	getSpecifiedOtherRecipientIds,
	isDirectMessageNote,
} from '@/misc/is-direct-message-note.js';
import { ChatService } from '@/core/ChatService.js';
import { NotificationService } from '@/core/NotificationService.js';
import { truncateBody } from '@/core/PushNotificationService.js';
import { IdService } from '@/core/IdService.js';
import {
	getDirectMessageChatPath,
	getDirectMessageNotificationTag,
	shouldCloseNotificationOnReadAll,
	shouldSuppressDirectMessagePush,
} from '../../../sw/src/scripts/direct-message.js';

const NOW = 1_760_000_000_000;

describe('is-direct-message-note helpers', () => {
	test('classifies 1v1 and group specified notes while excluding channel and self-only notes', () => {
		expect(isDirectMessageNote({
			userId: 'u1',
			visibility: 'specified',
			visibleUserIds: ['u2'],
			channelId: null,
		})).toBe(true);
		expect(isDirectMessageNote({
			userId: 'u1',
			visibility: 'specified',
			visibleUserIds: ['u1'],
			channelId: null,
		})).toBe(false);
		expect(isDirectMessageNote({
			userId: 'u1',
			visibility: 'specified',
			visibleUserIds: ['u2'],
			channelId: 'ch1',
		})).toBe(false);

		expect(getSpecifiedOtherRecipientIds({
			userId: 'u1',
			visibleUserIds: ['u1', 'u3', 'u2', 'u3'],
		})).toEqual(['u3', 'u2']);
		expect(getDirectMessageParticipantIds({
			userId: 'u2',
			visibleUserIds: ['u3', 'u1'],
		})).toEqual(['u1', 'u2', 'u3']);
		expect(getDirectMessageConversationKey({
			userId: 'u1',
			visibility: 'specified',
			visibleUserIds: ['u2'],
			channelId: null,
		}, 'u2')).toBe('fed:u1');
		expect(getDirectMessageConversationKey({
			userId: 'u2',
			visibility: 'specified',
			visibleUserIds: ['u3', 'u1'],
			channelId: null,
		}, 'u1')).toBe('fedGroup:u1,u2,u3');
		expect(canTokenReadDirectMessages(null)).toBe(true);
		expect(canTokenReadDirectMessages({ permission: ['read:drive'] })).toBe(false);
		expect(canTokenReadDirectMessages({ permission: ['read:account'] })).toBe(true);
	});
});

describe('ChatService DM unread separation & getUnreadFlags', () => {
	function buildChatRedis() {
		const sets = new Map<string, Set<string>>();
		const strings = new Map<string, string>();
		const getSet = (k: string) => {
			let s = sets.get(k);
			if (!s) {
				s = new Set();
				sets.set(k, s);
			}
			return s;
		};
		const makeBatch = () => {
			const ops: (() => unknown)[] = [];
			const batch = {
				sadd: (k: string, member: string) => {
					ops.push(() => {
						const s = getSet(k);
						const before = s.size;
						s.add(member);
						return s.size - before;
					});
					return batch;
				},
				srem: (k: string, member: string) => {
					ops.push(() => (getSet(k).delete(member) ? 1 : 0));
					return batch;
				},
				scard: (k: string) => {
					ops.push(() => getSet(k).size);
					return batch;
				},
				del: (...keys: string[]) => {
					ops.push(() => {
						let n = 0;
						for (const k of keys) {
							if (sets.delete(k)) n++;
							if (strings.delete(k)) n++;
						}
						return n;
					});
					return batch;
				},
				exec: jest.fn(async () => ops.map(fn => [null, fn()] as [null, unknown])),
			};
			return batch;
		};
		return {
			sets,
			smembers: jest.fn(async (k: string) => [...(sets.get(k) ?? [])]),
			sadd: jest.fn(async (k: string, m: string) => {
				const s = getSet(k);
				const before = s.size;
				s.add(m);
				return s.size - before;
			}),
			sismember: jest.fn(async (k: string, m: string) => (sets.get(k)?.has(m) ? 1 : 0)),
			scard: jest.fn(async (k: string) => sets.get(k)?.size ?? 0),
			del: jest.fn(async (...keys: string[]) => {
				let n = 0;
				for (const k of keys) {
					if (sets.delete(k)) n++;
					if (strings.delete(k)) n++;
				}
				return n;
			}),
			eval: jest.fn(async (_script: string, _numKeys: number, chatKey: string) => {
				sets.delete(chatKey);
				return 1;
			}),
			multi: jest.fn(makeBatch),
			pipeline: jest.fn(makeBatch),
		};
	}

	test('migrates legacy fed: markers in one pass and emits readAllDirectMessages when last DM is read', async () => {
		const redis = buildChatRedis();
		redis.sets.set('newChatMessagesExists:me1', new Set(['user:peer1', 'fed:remote1']));
		const publishMainStream = jest.fn<(...args: unknown[]) => Promise<void>>(async () => undefined);

		const service = new ChatService(
			{ url: 'https://shweet.icu', host: 'shweet.icu' } as never,
			redis as never,
			{} as never,
			{} as never,
			{} as never,
			{} as never,
			{} as never,
			{} as never,
			{} as never,
			{} as never,
			{} as never,
			new IdService({ now: NOW } as never, { id: 'aid' } as never),
			{ publishMainStream } as never,
			{} as never,
			{} as never,
			{} as never,
			{} as never,
			{} as never,
			{} as never,
			{ getUserPolicies: jest.fn(async () => ({ chatAvailability: 'available' })) } as never,
			{} as never,
			{} as never,
			{} as never,
			{ now: NOW, date: new Date(NOW) } as never,
			{
				getUserRelations: jest.fn(async () => new Map()),
			} as never,
		);

		const flags = await service.getUnreadFlags('me1');
		expect(flags).toEqual({ hasUnreadChatMessages: true, hasUnreadDirectMessages: true });
		expect(redis.sets.get('newChatMessagesExists:me1')).toEqual(new Set(['user:peer1']));
		expect(redis.sets.get('newDirectMessagesExists:me1')).toEqual(new Set(['fed:remote1']));
		expect(redis.smembers).toHaveBeenCalledTimes(2);

		await service.readDirectMessage('me1', 'fed:remote1');
		expect(redis.sets.get('newDirectMessagesExists:me1')?.size ?? 0).toBe(0);
		expect(publishMainStream).toHaveBeenCalledWith('me1', 'readAllDirectMessages', undefined);
	});
});

describe('NotificationService & PushNotificationService DM tagging and redaction', () => {
	test('tags Redis stream notifications with explicit isDirectMessage boolean and redacts DM WebPush payload', async () => {
		const xadd = jest.fn<(...args: unknown[]) => Promise<string>>(async () => '1760000000000-0');
		const sismember = jest.fn<(...args: unknown[]) => Promise<number>>(async () => 1);
		const pushNotification = jest.fn<(...args: unknown[]) => Promise<void>>(async () => undefined);
		const publishMainStream = jest.fn<(...args: unknown[]) => Promise<void>>(async () => undefined);
		let timerResolve!: () => void;
		const timerPromise = new Promise<void>(r => { timerResolve = r; });

		const service = new NotificationService(
			{ perUserNotificationsMaxCount: 100 } as never,
			{ xadd, sismember, get: jest.fn(async () => null) } as never,
			{} as never,
			{
				pack: jest.fn(async () => ({
					id: 'notif1',
					type: 'mention',
					note: {
						id: 'note1',
						userId: 'u2',
						visibility: 'specified',
						visibleUserIds: ['u1'],
						text: 'secret dm body',
						cw: 'secret cw',
						files: [{ id: 'f1' }],
						fileIds: ['f1'],
					},
				})),
			} as never,
			new IdService({ now: NOW } as never, { id: 'aid' } as never),
			{ publishMainStream } as never,
			{ pushNotification } as never,
			{
				userProfileCache: { fetch: jest.fn(async () => ({ notificationRecieveConfig: {} })) },
				findUserById: jest.fn(async () => ({ id: 'u1' })),
				getUserRelation: jest.fn(async () => ({ isMuting: false, isFollowing: true, isFollowed: true })),
			} as never,
			{} as never,
			{
				date: new Date(NOW),
				now: NOW,
				startPromiseTimer: jest.fn(() => {
					setImmediate(() => timerResolve());
					return timerPromise;
				}),
			} as never,
		);

		await service.createNotificationImmediate('u1', 'mention', { noteId: 'note1' }, 'u2', {
			isDirectMessage: true,
			directConversationKey: 'fed:u2',
		});

		expect(xadd).toHaveBeenCalledTimes(1);
		const storedJson = String(xadd.mock.calls[0][6]);
		expect(JSON.parse(storedJson).isDirectMessage).toBe(true);

		await timerPromise;
		await new Promise(r => setImmediate(r));
		expect(pushNotification).toHaveBeenCalledTimes(1);
		const pushed = pushNotification.mock.calls[0][2] as { note: { text: string | null; cw: string | null; files: unknown[] } };
		expect(pushed.note.text).toBeNull();
		expect(pushed.note.cw).toBeNull();
		expect(pushed.note.files).toEqual([]);

		const truncated = truncateBody('notification', {
			id: 'notif1',
			createdAt: new Date(NOW).toISOString(),
			type: 'mention',
			note: {
				id: 'note1',
				userId: 'u2',
				visibility: 'specified',
				visibleUserIds: ['u1'],
				text: 'secret dm body',
			},
		} as never);
		expect((truncated as unknown as { note: { text: string } }).note.text).toBe('');
	});
});

describe('SW direct-message push routing & suppression', () => {
	const dmNote = {
		userId: 'sender1',
		visibility: 'specified',
		visibleUserIds: ['me1'],
		channelId: null,
	};

	test('routes DM chat paths, suppresses visible active DM thread pushes, and keeps DM notifications open on readAllNotifications', () => {
		const path = getDirectMessageChatPath(dmNote, 'me1');
		expect(path).toBe('/chat/user/sender1');
		const tag = getDirectMessageNotificationTag('me1', path);
		expect(tag).toBe('chat:direct:me1:/chat/user/sender1');

		expect(shouldSuppressDirectMessagePush(
			dmNote,
			'me1',
			[{ visibilityState: 'visible', url: 'https://shweet.icu/chat/user/sender1/' }],
			['me1'],
		)).toBe(true);
		expect(shouldSuppressDirectMessagePush(
			dmNote,
			'me1',
			[{ visibilityState: 'hidden', url: 'https://shweet.icu/chat/user/sender1' }],
			['me1'],
		)).toBe(false);

		expect(shouldCloseNotificationOnReadAll({ tag, data: { type: 'notification', userId: 'me1' } }, 'me1')).toBe(false);
		expect(shouldCloseNotificationOnReadAll({ tag: 'reaction:n1', data: { type: 'notification', userId: 'me1', body: { note: dmNote } } }, 'me1')).toBe(false);
		expect(shouldCloseNotificationOnReadAll({ tag: 'reaction:n2', data: { type: 'notification', userId: 'me1', body: { note: { ...dmNote, visibility: 'public' } } } }, 'me1')).toBe(true);
	});
});
