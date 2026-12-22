/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { describe, expect, test, jest } from '@jest/globals';
import {
	CHANNEL_HANDLE_INVALID_ERROR_ID,
	CHANNEL_HANDLE_TAKEN_ERROR_ID,
	ChannelFederationService,
	normalizeChannelHandle,
} from '@/core/ChannelFederationService.js';
import { NoteEditService } from '@/core/NoteEditService.js';
import { ApRendererService } from '@/core/activitypub/ApRendererService.js';
import { ApMfmService } from '@/core/activitypub/ApMfmService.js';
import { MfmService } from '@/core/MfmService.js';
import { IdService } from '@/core/IdService.js';
import { IdentifiableError } from '@/misc/identifiable-error.js';
import type { MiChannel } from '@/models/Channel.js';
import type { MiNote } from '@/models/Note.js';
import type { MiRemoteUser, MiUser } from '@/models/User.js';
import { ChannelFederationAndQuietMode1797500000000 } from '../../migration/1797500000000-ChannelFederationAndQuietMode.js';

const NOW = 1_750_000_000_000;
const BASE_CONFIG = {
	url: 'https://shweet.icu',
	host: 'shweet.icu',
	id: 'aid',
};

function makeChannel(overrides: Partial<MiChannel> = {}): MiChannel {
	return {
		id: 'ch001',
		lastNotedAt: null,
		userId: 'owner1',
		user: null,
		name: 'Coffee Corner',
		description: 'Daily coffee notes',
		bannerId: null,
		banner: null,
		avatarId: null,
		avatar: null,
		pinnedNoteIds: [],
		color: '#86b300',
		isArchived: false,
		notesCount: 0,
		usersCount: 0,
		isSensitive: false,
		allowRenoteToExternal: true,
		broadcastToPublicTimeline: false,
		federationEnabled: true,
		handle: 'ch_coffee',
		handleLower: 'ch_coffee',
		postPolicy: 'followers',
		publicKeyPem: null,
		privateKeyPem: null,
		...overrides,
	};
}

describe('ChannelFederationAndQuietMode1797500000000 migration', () => {
	test('runs idempotent DDL, downgrades quiet-channel public notes/polls to home, and rolls back cleanly', async () => {
		const queries: string[] = [];
		const runner = {
			query: jest.fn(async (sql: string) => {
				queries.push(sql.trim().replace(/\s+/g, ' '));
				return [];
			}),
		};

		const migration = new ChannelFederationAndQuietMode1797500000000();
		await migration.up(runner);

		expect(queries.some(q => q.includes('ADD COLUMN IF NOT EXISTS "federationEnabled"'))).toBe(true);
		expect(queries.some(q => q.includes('CREATE TABLE IF NOT EXISTS "channel_block"'))).toBe(true);
		expect(queries.some(q => q.includes('CREATE UNIQUE INDEX IF NOT EXISTS "IDX_channel_handleLower"'))).toBe(true);
		expect(queries.some(q => q.startsWith('UPDATE "note" AS n SET "visibility" = \'home\''))).toBe(true);
		expect(queries.some(q => q.startsWith('UPDATE "poll" AS p SET "noteVisibility" = \'home\''))).toBe(true);

		queries.length = 0;
		await migration.down(runner);
		expect(queries.some(q => q.includes('DROP TABLE IF EXISTS "channel_block"'))).toBe(true);
		expect(queries.some(q => q.includes('DROP COLUMN IF EXISTS "federationEnabled"'))).toBe(true);
	});
});

describe('ChannelFederationService', () => {
	function buildService(overrides: Record<string, any> = {}) {
		const idService = new IdService({ now: NOW } as never, BASE_CONFIG as never);
		const deliver = jest.fn<(...args: unknown[]) => Promise<void>>(async () => undefined);
		const deliverMany = jest.fn<(...args: unknown[]) => Promise<void>>(async () => undefined);
		const emit = jest.fn<(...args: unknown[]) => Promise<void>>(async () => undefined);

		const service = new ChannelFederationService(
			BASE_CONFIG as never,
			{ federation: 'all', iconUrl: null } as never,
			{
				set: jest.fn(async () => 'OK'),
				del: jest.fn(async () => 1),
			} as never,
			{
				findOne: jest.fn(async () => null),
				findOneBy: jest.fn(async () => null),
				update: jest.fn(async () => ({ affected: 1 })),
				createQueryBuilder: jest.fn(),
			} as never,
			{
				insert: jest.fn(async () => undefined),
				delete: jest.fn(async () => ({ affected: 1 })),
				exists: jest.fn(async () => false),
				createQueryBuilder: jest.fn(),
			} as never,
			{
				exists: jest.fn(async () => false),
				findOneBy: jest.fn(async () => null),
				insertOne: jest.fn(async (v: unknown) => v),
				delete: jest.fn(async () => ({ affected: 1 })),
				find: jest.fn(async () => []),
			} as never,
			{
				exists: jest.fn(async () => false),
				findOne: jest.fn(async () => null),
			} as never,
			{
				exists: jest.fn(async () => false),
				insert: jest.fn(async () => undefined),
			} as never,
			{
				update: jest.fn(async () => ({ affected: 1 })),
			} as never,
			idService,
			{ toPuny: (h: string) => h.toLowerCase() } as never,
			{ deliver, deliverMany } as never,
			{
				addContext: <T>(x: T) => x,
				renderChannelAccept: (object: unknown, ch: MiChannel) => ({ type: 'Accept', actor: `https://shweet.icu/channels/${ch.id}`, object }),
				renderChannelReject: (object: unknown, ch: MiChannel) => ({ type: 'Reject', actor: `https://shweet.icu/channels/${ch.id}`, object }),
				renderChannelAnnounce: (ch: MiChannel, note: MiNote) => ({ type: 'Announce', actor: `https://shweet.icu/channels/${ch.id}`, object: `https://shweet.icu/notes/${note.id}` }),
				renderChannelUndo: (object: unknown, ch: MiChannel) => ({ type: 'Undo', actor: `https://shweet.icu/channels/${ch.id}`, object }),
			} as never,
			{ date: new Date(NOW), now: NOW } as never,
			{ getLogger: () => ({ info: jest.fn(), debug: jest.fn(), warn: jest.fn() }) } as never,
			overrides.followingsRepository,
			overrides.pollsRepository,
			overrides.fanoutTimelineService,
			overrides.featuredService,
			{ emit } as never,
		);

		return { service, deliver, deliverMany, emit, idService };
	}

	test('normalizes channel handles with ch_ prefix and validates slug bounds', () => {
		expect(normalizeChannelHandle('coffee')).toEqual({ handle: 'ch_coffee', handleLower: 'ch_coffee' });
		expect(normalizeChannelHandle('CH_Tea_Room')).toEqual({ handle: 'ch_Tea_Room', handleLower: 'ch_tea_room' });
		expect(normalizeChannelHandle('a')).toBeNull();
		expect(normalizeChannelHandle('bad-slug')).toBeNull();

		const { service } = buildService();
		expect(() => service.normalizeAndValidateHandle('x')).toThrow(
			expect.objectContaining({ id: CHANNEL_HANDLE_INVALID_ERROR_ID }),
		);
	});

	test('rejects handles colliding with existing local users or used usernames', async () => {
		const { service } = buildService();
		((service as any).usersRepository.exists as jest.Mock<() => Promise<boolean>>).mockResolvedValueOnce(true);

		await expect(service.assertHandleAvailable('ch_taken')).rejects.toThrow(
			expect.objectContaining({ id: CHANNEL_HANDLE_TAKEN_ERROR_ID }) as unknown as IdentifiableError,
		);
	});

	test('accepts remote follow with channel actor signature and rejects blocked actors', async () => {
		const { service, deliver } = buildService();
		const keypair = service.generateKeypair();
		const channel = makeChannel(keypair);
		((service as any).channelsRepository.findOneBy as jest.Mock<() => Promise<MiChannel>>).mockResolvedValue(channel);

		const remoteActor = {
			id: 'remote1',
			host: 'mastodon.example',
			uri: 'https://mastodon.example/users/alice',
			inbox: 'https://mastodon.example/users/alice/inbox',
		} as MiRemoteUser;

		const accepted = await service.handleRemoteFollow(remoteActor, channel.id, {
			id: 'https://mastodon.example/follows/1',
			type: 'Follow',
			actor: remoteActor.uri,
			object: 'https://shweet.icu/channels/ch001',
		});
		expect(accepted).toBe('ok: channel followed');
		expect(deliver).toHaveBeenCalledWith(
			{ id: channel.id, actorType: 'channel' },
			expect.objectContaining({ type: 'Accept' }),
			remoteActor.inbox,
			false,
		);

		deliver.mockClear();
		((service as any).channelBlocksRepository.exists as jest.Mock<() => Promise<boolean>>).mockResolvedValueOnce(true);
		const rejected = await service.handleRemoteFollow(remoteActor, channel.id, {
			type: 'Follow',
			actor: remoteActor.uri,
			object: 'https://shweet.icu/channels/ch001',
		});
		expect(rejected).toBe('skip: actor blocked by channel');
		expect(deliver).toHaveBeenCalledWith(
			{ id: channel.id, actorType: 'channel' },
			expect.objectContaining({ type: 'Reject' }),
			remoteActor.inbox,
			false,
		);
	});

	test('announces quiet home notes only to channel followers while public notes include author follower sharedInboxes', async () => {
		const authorSharedQb = {
			select: () => authorSharedQb,
			where: () => authorSharedQb,
			andWhere: () => authorSharedQb,
			getRawMany: jest.fn(async () => [{ sharedInbox: 'https://author-follower.example/inbox' }]),
		};
		const { service, deliverMany, idService } = buildService({
			followingsRepository: { createQueryBuilder: () => authorSharedQb },
		});
		const keypair = service.generateKeypair();
		const channel = makeChannel(keypair);
		const channelFollowersQb = {
			innerJoin: () => channelFollowersQb,
			select: () => channelFollowersQb,
			addSelect: () => channelFollowersQb,
			where: () => channelFollowersQb,
			andWhere: () => channelFollowersQb,
			getRawMany: jest.fn(async () => [{ inbox: 'https://ch-follower.example/u/inbox', sharedInbox: 'https://ch-follower.example/inbox' }]),
		};
		((service as any).channelFollowingsRepository.createQueryBuilder as jest.Mock).mockReturnValue(channelFollowersQb);

		const homeNote = {
			id: idService.gen(NOW - 1000),
			userId: 'owner1',
			visibility: 'home',
			localOnly: false,
			renoteId: null,
			fileIds: [],
			hasPoll: false,
		} as unknown as MiNote;
		await service.announceNoteToFollowers(channel, homeNote, { id: 'owner1', host: null } as MiUser);
		expect(deliverMany).toHaveBeenCalledTimes(1);
		const homeInboxes = (deliverMany.mock.calls[0] as unknown[])[2] as Map<string, boolean>;
		expect([...homeInboxes.keys()]).toEqual(['https://ch-follower.example/inbox']);

		deliverMany.mockClear();
		const publicNote = { ...homeNote, id: idService.gen(NOW), visibility: 'public' } as MiNote;
		await service.announceNoteToFollowers(channel, publicNote, { id: 'owner1', host: null } as MiUser);
		const publicInboxes = (deliverMany.mock.calls[0] as unknown[])[2] as Map<string, boolean>;
		expect([...publicInboxes.keys()]).toEqual([
			'https://ch-follower.example/inbox',
			'https://author-follower.example/inbox',
		]);
	});

	test('emits internalEventService unfollowChannel when blocking a local or remote user', async () => {
		const { service, emit } = buildService();
		const channel = makeChannel();
		await service.addBlock(channel, { userId: 'spammer1' });
		expect(emit).toHaveBeenCalledWith('unfollowChannel', { userId: 'spammer1', channelId: channel.id });
	});
});

describe('ApRendererService federated channel note footer & audience', () => {
	test('appends concise 📺 @ch_slug@host footer, omits author followers on home channel notes, and ignores email substrings', async () => {
		const idService = new IdService({ now: NOW } as never, BASE_CONFIG as never);
		const mfmService = new MfmService(BASE_CONFIG as never, {} as never);
		const apMfmService = new ApMfmService(mfmService);
		const channel = makeChannel({ id: 'ch001', handle: 'ch_coffee', federationEnabled: true });

		const renderer = new ApRendererService(
			BASE_CONFIG as never,
			{ iconUrl: 'https://shweet.icu/icon.png' } as never,
			{} as never,
			{} as never,
			{ countBy: jest.fn(async () => 0) } as never,
			{ findBy: jest.fn(async () => []), findOneBy: jest.fn(async () => null) } as never,
			{ findOneBy: jest.fn(async () => null) } as never,
			{} as never,
			{ emojisByKeyCache: { fetchMany: jest.fn(async () => ({ values: [] })) } } as never,
			{ genLocalUserUri: (id: string) => `https://shweet.icu/users/${id}` } as never,
			{} as never,
			{} as never,
			apMfmService,
			mfmService,
			idService,
			{ isUriLocal: (u: string) => u.startsWith('https://shweet.icu/') } as never,
			{} as never,
			{ findUsersById: jest.fn(async () => new Map()) } as never,
			{} as never,
			{ date: new Date(NOW), now: NOW } as never,
			{ findOne: jest.fn(async () => channel) } as never,
		);

		const homeNote = {
			id: idService.gen(NOW),
			userId: 'author1',
			channelId: channel.id,
			text: 'Contact me at mail@ch_coffee.org',
			cw: null,
			mandatoryCW: null,
			visibility: 'home',
			localOnly: false,
			fileIds: [],
			tags: [],
			mentions: [],
			mentionedRemoteUsers: '[]',
			emojis: [],
			hasPoll: false,
			replyId: null,
			renoteId: null,
			updatedAt: null,
		} as unknown as MiNote;

		const rendered = await renderer.renderNote(homeNote, { id: 'author1', host: null, mandatoryCW: null } as unknown as MiUser, false);
		expect(rendered.to).toContain('https://shweet.icu/channels/ch001');
		expect(rendered.to).not.toContain('https://shweet.icu/users/author1/followers');
		expect(rendered.audience).toBe('https://shweet.icu/channels/ch001');
		expect((rendered as any)._misskey_content).toBe('Contact me at mail@ch_coffee.org\n\n📺 @ch_coffee@shweet.icu');
		expect(rendered.content).toContain('<span class="channel-inline">📺 <span class="h-card"><a href="https://shweet.icu/channels/ch001" class="u-url mention">@<span>ch_coffee@shweet.icu</span></a></span></span>');
	});
});

describe('NoteEditService channel membership invariance on edit', () => {
	test('never escalates a private or unchanneled reply into parent reply channel on edit', async () => {
		const idService = new IdService({ now: NOW } as never, BASE_CONFIG as never);
		const parentChannelNote = {
			id: idService.gen(NOW - 5000),
			userId: 'localAlice',
			userHost: null,
			channelId: 'ch001',
			threadId: null,
			visibility: 'public',
			localOnly: false,
		} as unknown as MiNote;
		const remoteDmReply = {
			id: idService.gen(NOW - 2000),
			userId: 'remoteBob',
			userHost: 'remote.example',
			replyId: parentChannelNote.id,
			renoteId: null,
			channelId: null,
			visibility: 'specified',
			visibleUserIds: ['localAlice'],
			localOnly: false,
			text: 'Private DM reply',
			cw: null,
			fileIds: [],
			hasPoll: false,
			reactions: {},
			reactionAndUserPairCache: [],
			updatedAt: null,
		} as unknown as MiNote;

		const updatedPatches: Array<Partial<MiNote>> = [];
		const notesRepository = {
			findOneBy: jest.fn(async ({ id }: { id: string }) => {
				if (id === remoteDmReply.id) return remoteDmReply;
				if (id === parentChannelNote.id) return parentChannelNote;
				return null;
			}),
			update: jest.fn(async (_id: string, patch: Partial<MiNote>) => {
				updatedPatches.push(patch);
				return { affected: 1 };
			}),
			findOneByOrFail: jest.fn(async () => ({ ...remoteDmReply, ...updatedPatches.at(-1) })),
		};
		const channelsFindOneBy = jest.fn(async () => makeChannel({ id: 'ch001' }));

		const service = new NoteEditService(
			{ ...BASE_CONFIG, maxNoteLength: 3000, maxRemoteNoteLength: 10000, maxCwLength: 500, maxRemoteCwLength: 1000 } as never,
			{ sensitiveWords: [], prohibitedWords: [], silencedHosts: [], mediaSilencedHosts: [] } as never,
			{} as never,
			{} as never,
			{ findBy: jest.fn(async () => [{ id: 'localAlice', username: 'alice', host: null, uri: null }]) } as never,
			notesRepository as never,
			{} as never,
			{} as never,
			{} as never,
			{} as never,
			{ findOneBy: channelsFindOneBy } as never,
			{} as never,
			{} as never,
			{} as never,
			{ findOneBy: jest.fn(async () => null), insert: jest.fn(async () => undefined) } as never,
			{ findOneBy: jest.fn(async () => null) } as never,
			{} as never,
			{} as never,
			{} as never,
			idService,
			{} as never,
			{ createPostNoteJob: jest.fn(async () => undefined) } as never,
			{} as never,
			{} as never,
			{} as never,
			{} as never,
			{} as never,
			{} as never,
			{} as never,
			{} as never,
			{ getUserPolicies: jest.fn(async () => ({ canPublicNote: true, mentionLimit: 20 })) } as never,
			{} as never,
			{} as never,
			{} as never,
			{ isSilencedHost: () => false, isMediaSilencedHost: () => false, isKeyWordIncluded: () => false } as never,
			{} as never,
			{
				findUserById: jest.fn(async () => ({ id: 'localAlice', username: 'alice', host: null, uri: null })),
				userProfileCache: { fetchMany: jest.fn(async () => []) },
			} as never,
			{} as never,
			{
				checkProhibitedWordsContain: () => false,
				checkQuotePermissions: jest.fn(async () => undefined),
				extractMentionedUsers: jest.fn(async () => []),
			} as never,
			{ date: new Date(NOW), now: NOW } as never,
			{} as never,
			{} as never,
			{ isChannelFederatable: () => true } as never,
		);

		const remoteActor = {
			id: 'remoteBob',
			username: 'bob',
			host: 'remote.example',
			uri: 'https://remote.example/users/bob',
		} as unknown as MiUser;

		await service.edit(remoteActor, remoteDmReply.id, {
			text: 'Edited private DM reply',
			visibility: 'specified',
			visibleUsers: [],
		});

		expect(channelsFindOneBy).not.toHaveBeenCalled();
		expect(updatedPatches).toHaveLength(1);
		expect(updatedPatches[0]?.channelId).toBeNull();
		expect(updatedPatches[0]?.visibility).toBe('specified');
		expect(updatedPatches[0]?.visibleUserIds).toEqual(['localAlice']);
	});
});
