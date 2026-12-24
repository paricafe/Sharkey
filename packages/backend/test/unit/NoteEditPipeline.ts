/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { EventEmitter } from 'events';
import { describe, expect, jest, test } from '@jest/globals';
import {
	NoteEditService,
	NOTE_CANNOT_CHANGE_VISIBILITY_ERROR_ID,
	NOTE_CANNOT_TOGGLE_POLL_ERROR_ID,
	NOTE_RESTRICTED_BY_ROLE_ERROR_ID,
	canNarrowLocalNoteVisibility,
} from '@/core/NoteEditService.js';
import { ApInboxService } from '@/core/activitypub/ApInboxService.js';
import { ApQuestionService } from '@/core/activitypub/models/ApQuestionService.js';
import { SearchService } from '@/core/SearchService.js';
import { EndedPollNotificationProcessorService } from '@/queue/processors/EndedPollNotificationProcessorService.js';
import NotesShowEndpoint from '@/server/api/endpoints/notes/show.js';
import NotesVersionsEndpoint from '@/server/api/endpoints/notes/versions.js';
import { Connection } from '@/server/api/stream/Connection.js';
import { CountingSet } from '@/misc/CountingSet.js';
import { MiNote } from '@/models/Note.js';
import { MiPoll } from '@/models/Poll.js';
import { MiPollVote } from '@/models/PollVote.js';
import { NoteEdit } from '@/models/NoteEdit.js';
import { MiDriveFile } from '@/models/DriveFile.js';

function createNoteEditHarness(initial: {
	note: any;
	poll?: any | null;
	alwaysMarkNsfw?: boolean;
}) {
	const insertedEdits: any[] = [];
	const updatedNotes: any[] = [];
	const updatedPolls: any[] = [];
	const deletedPollVotes: any[] = [];
	const updatedFiles: any[] = [];
	const streamEvents: any[] = [];
	const removedTimelines: Array<[string, string]> = [];
	const unindexedNotes: any[] = [];
	let currentNote = { ...initial.note };
	let currentPoll = initial.poll ? { ...initial.poll } : null;

	const makeQb = (result: any) => {
		const qb: any = {
			setLock() { return qb; },
			where() { return qb; },
			andWhere() { return qb; },
			select() { return qb; },
			getOne: jest.fn(async () => result),
			getMany: jest.fn(async () => []),
			getRawOne: jest.fn(async () => ({ count: 2 })),
		};
		return qb;
	};

	const db = {
		transaction: async (fn: (em: any) => Promise<any>) => {
			return await fn({
				getRepository(entity: any) {
					if (entity === MiNote) {
						return {
							createQueryBuilder: () => makeQb(currentNote),
							update: async (_id: string, patch: any) => {
								updatedNotes.push(patch);
								currentNote = { ...currentNote, ...patch };
							},
							findOneByOrFail: async () => currentNote,
						};
					}
					if (entity === MiPoll) {
						return {
							createQueryBuilder: () => makeQb(currentPoll),
							update: async (_where: any, patch: any) => {
								updatedPolls.push(patch);
								currentPoll = { ...currentPoll, ...patch };
							},
							insert: async (poll: any) => {
								updatedPolls.push(poll);
								currentPoll = poll;
							},
							delete: async () => { currentPoll = null; },
						};
					}
					if (entity === MiPollVote) {
						return {
							createQueryBuilder: () => makeQb(null),
							delete: async (where: any) => { deletedPollVotes.push(where); },
						};
					}
					if (entity === NoteEdit) {
						return {
							findOneBy: async () => null,
							insert: async (row: any) => { insertedEdits.push(row); },
						};
					}
					if (entity === MiDriveFile) {
						return {
							update: async (where: any, patch: any) => { updatedFiles.push({ where, patch }); },
						};
					}
					throw new Error(`unexpected entity ${entity?.name}`);
				},
			});
		},
	};

	const service = new NoteEditService(
		{ maxNoteLength: 3000, maxCwLength: 500, host: 'example.com' } as any,
		{ sensitiveWords: [], prohibitedWords: [], silencedHosts: [], mediaSilencedHosts: [] } as any,
		db as any,
		{} as any,
		{ findBy: async () => [] } as any,
		{ findOneBy: async () => currentNote, createQueryBuilder: () => makeQb(null) } as any,
		{} as any,
		{} as any,
		{} as any,
		{ find: async () => [] } as any,
		{ findOneBy: async () => null } as any,
		{} as any,
		{ find: async () => [] } as any,
		{} as any,
		{} as any,
		{ findOneBy: async () => currentPoll } as any,
		{} as any,
		{} as any,
		{} as any,
		{ gen: () => 'edit1', parse: () => ({ date: new Date('2026-01-01T00:00:00Z') }) } as any,
		{
			publishNoteStream: async (...args: any[]) => { streamEvents.push(args); },
			publishDriveStream: async () => {},
		} as any,
		{ createPostNoteJob: async () => {} } as any,
		{ remove: async (tl: string, id: string) => { removedTimelines.push([tl, id]); } } as any,
		{} as any,
		{} as any,
		{} as any,
		{} as any,
		{} as any,
		{} as any,
		{} as any,
		{
			getUserPolicies: async () => ({
				canPublicNote: true,
				mentionLimit: 10,
				alwaysMarkNsfw: Boolean(initial.alwaysMarkNsfw),
			}),
		} as any,
		{ unindexNote: async (n: any) => { unindexedNotes.push(n); } } as any,
		{} as any,
		{} as any,
		{ isKeyWordIncluded: () => false, isSilencedHost: () => false, isMediaSilencedHost: () => false } as any,
		{} as any,
		{} as any,
		{} as any,
		{ checkProhibitedWordsContain: () => false, checkQuotePermissions: async () => {}, extractMentionedUsers: async () => [] } as any,
		{ date: new Date('2026-01-02T00:00:00Z'), now: new Date('2026-01-02T00:00:00Z').getTime() } as any,
		{} as any,
		{} as any,
	);

	return {
		service,
		insertedEdits,
		updatedNotes,
		updatedPolls,
		deletedPollVotes,
		updatedFiles,
		streamEvents,
		removedTimelines,
		unindexedNotes,
	};
}

describe('Phase 2 note editing pipeline', () => {
	test('canNarrowLocalNoteVisibility enforces unidirectional narrowing rules', () => {
		expect(canNarrowLocalNoteVisibility('public', 'home', null)).toBe(true);
		expect(canNarrowLocalNoteVisibility('public', 'followers', null)).toBe(true);
		expect(canNarrowLocalNoteVisibility('home', 'followers', null)).toBe(true);
		expect(canNarrowLocalNoteVisibility('home', 'public', null)).toBe(false);
		expect(canNarrowLocalNoteVisibility('followers', 'home', null)).toBe(false);
		expect(canNarrowLocalNoteVisibility('public', 'specified', null)).toBe(false);
		expect(canNarrowLocalNoteVisibility('specified', 'public', null)).toBe(false);
		expect(canNarrowLocalNoteVisibility('public', 'home', 'ch1')).toBe(true);
		expect(canNarrowLocalNoteVisibility('public', 'followers', 'ch1')).toBe(false);
	});

	test('rejects visibility widening and poll toggling', async () => {
		const user = { id: 'u1', host: null, username: 'alice', uri: null } as any;
		const h1 = createNoteEditHarness({
			note: { id: 'n1', userId: 'u1', visibility: 'followers', localOnly: false, channelId: null, replyId: null, renoteId: null, text: 'hi', cw: null, fileIds: [], attachedFileTypes: [], emojis: [], tags: [], reactions: {}, reactionAndUserPairCache: [], visibleUserIds: [], mentions: [], hasPoll: false },
		});
		await expect(h1.service.edit(user, 'n1', { text: 'hi2', visibility: 'public' })).rejects.toMatchObject({
			id: NOTE_CANNOT_CHANGE_VISIBILITY_ERROR_ID,
		});
		await expect(h1.service.edit(user, 'n1', { text: 'hi', poll: { choices: ['a', 'b'], multiple: false, expiresAt: null } })).rejects.toMatchObject({
			id: NOTE_CANNOT_TOGGLE_POLL_ERROR_ID,
		});
	});

	test('enforces alwaysMarkNsfw on fileSensitives and applies atomic comment updates', async () => {
		const user = { id: 'u1', host: null, username: 'alice', uri: null } as any;
		const blocked = createNoteEditHarness({
			note: { id: 'n1', userId: 'u1', visibility: 'public', localOnly: false, channelId: null, replyId: null, renoteId: null, text: 'hi', cw: null, fileIds: ['f1'], attachedFileTypes: ['image/png'], emojis: [], tags: [], reactions: {}, reactionAndUserPairCache: [], visibleUserIds: [], mentions: [], hasPoll: false },
			alwaysMarkNsfw: true,
		});
		await expect(blocked.service.edit(user, 'n1', {
			text: 'hi',
			fileSensitives: [{ fileId: 'f1', isSensitive: false }],
		})).rejects.toMatchObject({ id: NOTE_RESTRICTED_BY_ROLE_ERROR_ID });

		const allowed = createNoteEditHarness({
			note: { id: 'n1', userId: 'u1', visibility: 'public', localOnly: false, channelId: null, replyId: null, renoteId: null, text: 'hi', cw: null, fileIds: ['f1'], attachedFileTypes: ['image/png'], emojis: [], tags: [], reactions: {}, reactionAndUserPairCache: [], visibleUserIds: [], mentions: [], hasPoll: false },
		});
		await allowed.service.edit(user, 'n1', {
			text: 'hi',
			fileComments: [{ fileId: 'f1', comment: 'caption' }],
			fileSensitives: [{ fileId: 'f1', isSensitive: true }],
		});
		expect(allowed.updatedFiles).toEqual([
			{ where: { id: 'f1', userId: 'u1' }, patch: { comment: 'caption' } },
			{ where: { id: 'f1', userId: 'u1' }, patch: { isSensitive: true } },
		]);
	});

	test('preserves poll votes on deadline-only edit and resets with snapshot on choice edit', async () => {
		const user = { id: 'u1', host: null, username: 'alice', uri: null } as any;
		const basePoll = {
			noteId: 'n1',
			choices: ['A', 'B'],
			votes: [3, 5],
			multiple: false,
			expiresAt: new Date('2026-01-03T00:00:00Z'),
			noteVisibility: 'public',
		};
		const deadlineOnly = createNoteEditHarness({
			note: { id: 'n1', userId: 'u1', visibility: 'public', localOnly: false, channelId: null, replyId: null, renoteId: null, text: 'q', cw: null, fileIds: [], attachedFileTypes: [], emojis: [], tags: [], reactions: {}, reactionAndUserPairCache: [], visibleUserIds: [], mentions: [], hasPoll: true },
			poll: basePoll,
		});
		await deadlineOnly.service.edit(user, 'n1', {
			text: 'q',
			poll: { choices: ['A', 'B'], multiple: false, expiresAt: new Date('2026-01-04T00:00:00Z') },
		});
		expect(deadlineOnly.deletedPollVotes).toHaveLength(0);
		expect(deadlineOnly.updatedPolls[0].votes).toEqual([3, 5]);
		expect(deadlineOnly.insertedEdits[0].poll).toMatchObject({ choices: ['A', 'B'], votes: [3, 5], multiple: false });

		const choiceEdit = createNoteEditHarness({
			note: { id: 'n1', userId: 'u1', visibility: 'public', localOnly: false, channelId: null, replyId: null, renoteId: null, text: 'q', cw: null, fileIds: [], attachedFileTypes: [], emojis: [], tags: [], reactions: {}, reactionAndUserPairCache: [], visibleUserIds: [], mentions: [], hasPoll: true },
			poll: basePoll,
		});
		await choiceEdit.service.edit(user, 'n1', {
			text: 'q',
			poll: { choices: ['A', 'C'], multiple: false, expiresAt: new Date('2026-01-04T00:00:00Z') },
		});
		expect(choiceEdit.deletedPollVotes).toEqual([{ noteId: 'n1' }]);
		expect(choiceEdit.updatedPolls[0].votes).toEqual([0, 0]);
		expect(choiceEdit.insertedEdits[0].poll).toMatchObject({ choices: ['A', 'B'], votes: [3, 5] });
		expect(choiceEdit.streamEvents[0]?.[2]?.body).toMatchObject({
			text: 'q',
			visibility: 'public',
			pollVotesReset: true,
		});
		expect(choiceEdit.streamEvents[0]?.[2]?.body?.updatedAt).toBeTruthy();
	});

	test('visibility narrowing unindexes note, cleans local fanout, and emits previousVisibility', async () => {
		const user = { id: 'u1', host: null, username: 'alice', uri: null } as any;
		const h = createNoteEditHarness({
			note: { id: 'n1', userId: 'u1', visibility: 'public', localOnly: false, channelId: null, replyId: null, renoteId: null, text: 'hi', cw: null, fileIds: [], attachedFileTypes: [], emojis: [], tags: [], reactions: {}, reactionAndUserPairCache: [], visibleUserIds: [], mentions: [], hasPoll: false },
		});
		await h.service.edit(user, 'n1', { text: 'hi', visibility: 'followers' });
		expect(h.unindexedNotes).toHaveLength(1);
		expect(h.removedTimelines.some(([tl, id]) => tl === 'localTimeline' && id === 'n1')).toBe(true);
		expect(h.streamEvents[0]?.[2]).toMatchObject({ visibility: 'followers', previousVisibility: 'public' });
		expect(h.streamEvents[0]?.[2]?.body).toMatchObject({ text: 'hi', visibility: 'followers' });
		expect(h.updatedNotes[0]?.mentions).toEqual([]);
		expect(h.updatedNotes[0]?.mentionedRemoteUsers).toBe('[]');
	});

	test('SearchService.unindexNote deletes narrowed followers-only note from Meilisearch', async () => {
		const deleteDocument = jest.fn(async () => ({}));
		const search = new SearchService(
			{ fulltextSearch: { provider: 'meilisearch' }, meilisearch: { index: 'idx' } } as any,
			{ index: () => ({ updateSettings: jest.fn(), deleteDocument }) } as any,
			{} as any,
			{} as any,
			{} as any,
			{} as any,
			{ getLogger: () => ({ info: jest.fn() }) } as any,
			{ now: 0 } as any,
		);
		await search.unindexNote({ id: 'n1', visibility: 'followers' } as any);
		expect(deleteDocument).toHaveBeenCalledWith('n1');
	});

	test('EndedPollNotificationProcessorService notifies note.userId and skips stale deadline jobs', async () => {
		const notified: string[] = [];
		const proc = new EndedPollNotificationProcessorService(
			{ findOneBy: async () => ({ id: 'n1', userId: 'author1', hasPoll: true }) } as any,
			{
				createQueryBuilder: () => ({
					select() { return this; },
					groupBy() { return this; },
					where() { return this; },
					getRawMany: async () => [{ vote_userId: 'voter1' }],
				}),
			} as any,
			{
				findUsersById: async (ids: Set<string>) => new Map([...ids].map(id => [id, { id, host: null }])),
			} as any,
			{ createNotification: (userId: string) => { notified.push(userId); } } as any,
			{ logger: { createSubLogger: () => ({}) } } as any,
			{ now: 12_000 } as any,
			{ findOneBy: async () => ({ noteId: 'n1', expiresAt: new Date(10_000) }) } as any,
		);
		await proc.process({ data: { noteId: 'n1', expiresAt: 5_000 } } as any);
		expect(notified).toEqual([]);
		await proc.process({ data: { noteId: 'n1', expiresAt: 10_000 } } as any);
		expect(notified.sort()).toEqual(['author1', 'voter1']);
	});

	test('allows supported remote narrowing, rejects unsupported remote narrowing, and ignores remote widening', async () => {
		const remoteUser = { id: 'r1', host: 'remote.example', username: 'bob', uri: 'https://remote.example/users/bob' } as any;
		const narrow = createNoteEditHarness({
			note: { id: 'n1', userId: 'r1', visibility: 'public', localOnly: false, channelId: null, replyId: null, renoteId: null, text: 'hi', cw: null, fileIds: [], attachedFileTypes: [], emojis: [], tags: [], reactions: {}, reactionAndUserPairCache: [], visibleUserIds: [], mentions: [], hasPoll: false },
		});
		await narrow.service.edit(remoteUser, 'n1', { text: 'hi2', visibility: 'followers' });
		expect(narrow.updatedNotes[0]?.visibility).toBe('followers');
		expect(narrow.unindexedNotes).toHaveLength(1);
		expect(narrow.streamEvents[0]?.[2]).toMatchObject({ visibility: 'followers', previousVisibility: 'public' });

		const channelNarrow = createNoteEditHarness({
			note: { id: 'nc1', userId: 'r1', visibility: 'public', localOnly: false, channelId: 'ch1', replyId: null, renoteId: null, text: 'hi', cw: null, fileIds: [], attachedFileTypes: [], emojis: [], tags: [], reactions: {}, reactionAndUserPairCache: [], visibleUserIds: [], mentions: [], hasPoll: false },
		});
		(channelNarrow.service as any).channelsRepository = { findOneBy: async () => ({ id: 'ch1', broadcastToPublicTimeline: true }) };
		await channelNarrow.service.edit(remoteUser, 'nc1', { text: 'hi2', visibility: 'home' });
		expect(channelNarrow.updatedNotes[0]?.visibility).toBe('home');

		const publicToSpecified = createNoteEditHarness({
			note: { id: 'n3', userId: 'r1', visibility: 'public', localOnly: false, channelId: null, replyId: null, renoteId: null, text: 'hi', cw: null, fileIds: [], attachedFileTypes: [], emojis: [], tags: [], reactions: {}, reactionAndUserPairCache: [], visibleUserIds: [], mentions: [], hasPoll: false },
		});
		await expect(publicToSpecified.service.edit(remoteUser, 'n3', { text: 'secret', visibility: 'specified' })).rejects.toMatchObject({
			id: NOTE_CANNOT_CHANGE_VISIBILITY_ERROR_ID,
		});
		expect(publicToSpecified.updatedNotes).toHaveLength(0);

		const channelToFollowers = createNoteEditHarness({
			note: { id: 'nc2', userId: 'r1', visibility: 'public', localOnly: false, channelId: 'ch1', replyId: null, renoteId: null, text: 'hi', cw: null, fileIds: [], attachedFileTypes: [], emojis: [], tags: [], reactions: {}, reactionAndUserPairCache: [], visibleUserIds: [], mentions: [], hasPoll: false },
		});
		await expect(channelToFollowers.service.edit(remoteUser, 'nc2', { text: 'secret', visibility: 'followers' })).rejects.toMatchObject({
			id: NOTE_CANNOT_CHANGE_VISIBILITY_ERROR_ID,
		});
		expect(channelToFollowers.updatedNotes).toHaveLength(0);

		const widen = createNoteEditHarness({
			note: { id: 'n2', userId: 'r1', visibility: 'followers', localOnly: false, channelId: null, replyId: null, renoteId: null, text: 'hi', cw: null, fileIds: [], attachedFileTypes: [], emojis: [], tags: [], reactions: {}, reactionAndUserPairCache: [], visibleUserIds: [], mentions: [], hasPoll: false },
		});
		await widen.service.edit(remoteUser, 'n2', { text: 'hi2', visibility: 'public' });
		expect(widen.updatedNotes[0]?.visibility).toBe('followers');
		expect(widen.unindexedNotes).toHaveLength(0);
	});

	test('ApQuestionService locks note then poll in transaction, rejects narrowed audience, and clears votes on choice changes', async () => {
		const run = async (opts: {
			nextQuestion: any;
			noteVisibility?: MiNote['visibility'];
			noteVisibleUserIds?: string[];
			audienceVisibility?: MiNote['visibility'];
			audienceVisibleUsers?: Array<{ id: string }>;
		}) => {
			const deleted: any[] = [];
			const updated: any[] = [];
			const locks: Array<{ entity: any; mode: string }> = [];
			const noteRow = {
				id: 'n1',
				userId: 'r1',
				visibility: opts.noteVisibility ?? 'public',
				visibleUserIds: opts.noteVisibleUserIds ?? [],
			};
			const lockedPollRow = {
				noteId: 'n1',
				userId: 'r1',
				choices: ['A', 'B', 'C'],
				votes: [1, 2, 3],
				multiple: false,
				expiresAt: new Date('2026-01-03T00:00:00Z'),
			};
			const makeRepoQb = (entity: any, row: any) => {
				const qb: any = {
					setLock(mode: string) {
						locks.push({ entity, mode });
						return qb;
					},
					where() { return qb; },
					getOne: jest.fn(async () => row),
				};
				return qb;
			};
			const txManager = {
				getRepository(entity: any) {
					if (entity === MiNote) {
						return { createQueryBuilder: () => makeRepoQb(MiNote, noteRow) };
					}
					if (entity === MiPoll) {
						return {
							createQueryBuilder: () => makeRepoQb(MiPoll, lockedPollRow),
							update: jest.fn(async (where: any, patch: any) => { updated.push([MiPoll, where, patch]); }),
						};
					}
					if (entity === MiPollVote) {
						return {
							delete: jest.fn(async (where: any) => { deleted.push([MiPollVote, where]); }),
						};
					}
					throw new Error(`unexpected entity ${entity?.name}`);
				},
			};
			const service = new ApQuestionService(
				{} as any,
				{} as any,
				{ findOneBy: async () => noteRow } as any,
				{
					manager: {
						transaction: jest.fn(async (fn: (em: any) => Promise<boolean>) => await fn(txManager)),
					},
				} as any,
				{ createResolver: () => ({ resolve: async () => opts.nextQuestion }) } as any,
				{ logger: {} } as any,
				{ isUriLocal: () => false } as any,
				{ findUserById: async () => ({ id: 'r1', host: 'remote.example', uri: 'https://remote.example/users/bob' }) } as any,
				{
					parseAudience: async () => ({
						visibility: opts.audienceVisibility ?? 'public',
						mentionedUsers: [],
						visibleUsers: opts.audienceVisibleUsers ?? [],
					}),
				} as any,
			);
			const hasNarrower = await service.hasNarrowerAudience(opts.nextQuestion, { id: 'r1' } as any);
			const changed = await service.updateQuestion(opts.nextQuestion);
			return { changed, deleted, updated, locks, hasNarrower };
		};

		const shrunk = await run({
			nextQuestion: {
				id: 'https://remote.example/notes/q1',
				type: 'Question',
				attributedTo: 'https://remote.example/users/bob',
				oneOf: [
					{ name: 'A', replies: { totalItems: 4 } },
					{ name: 'B', replies: { totalItems: 1 } },
				],
			},
		});
		expect(shrunk.changed).toBe(true);
		expect(shrunk.locks).toEqual([
			{ entity: MiNote, mode: 'for_no_key_update' },
			{ entity: MiPoll, mode: 'pessimistic_write' },
		]);
		expect(shrunk.deleted).toEqual([[MiPollVote, { noteId: 'n1' }]]);
		expect(shrunk.updated[0]?.[0]).toBe(MiPoll);
		expect(shrunk.updated[0]?.[2]).toMatchObject({ choices: ['A', 'B'], votes: [4, 1] });

		const votesOnly = await run({
			nextQuestion: {
				id: 'https://remote.example/notes/q1',
				type: 'Question',
				attributedTo: 'https://remote.example/users/bob',
				oneOf: [
					{ name: 'A', replies: { totalItems: 2 } },
					{ name: 'B', replies: { totalItems: 2 } },
					{ name: 'C', replies: { totalItems: 3 } },
				],
				endTime: '2026-01-03T00:00:00Z',
			},
		});
		expect(votesOnly.changed).toBe(true);
		expect(votesOnly.deleted).toHaveLength(0);
		expect(votesOnly.updated[0]?.[2]).toMatchObject({ choices: ['A', 'B', 'C'], votes: [2, 2, 3] });

		await expect(run({
			nextQuestion: {
				id: 'https://remote.example/notes/q1',
				type: 'Question',
				attributedTo: 'https://remote.example/users/bob',
				oneOf: [
					{ name: 'Secret A', replies: { totalItems: 0 } },
					{ name: 'Secret B', replies: { totalItems: 0 } },
				],
			},
			noteVisibility: 'public',
			audienceVisibility: 'followers',
		})).rejects.toMatchObject({ id: NOTE_CANNOT_CHANGE_VISIBILITY_ERROR_ID });

		await expect(run({
			nextQuestion: {
				id: 'https://remote.example/notes/q1',
				type: 'Question',
				attributedTo: 'https://remote.example/users/bob',
				oneOf: [
					{ name: 'Only A', replies: { totalItems: 0 } },
					{ name: 'Only A 2', replies: { totalItems: 0 } },
				],
			},
			noteVisibility: 'specified',
			noteVisibleUserIds: ['uA', 'uB'],
			audienceVisibility: 'specified',
			audienceVisibleUsers: [{ id: 'uA' }],
		})).rejects.toMatchObject({ id: NOTE_CANNOT_CHANGE_VISIBILITY_ERROR_ID });

		const shrunkRecipientsOnlyCheck = await run({
			nextQuestion: {
				id: 'https://remote.example/notes/q1',
				type: 'Question',
				attributedTo: 'https://remote.example/users/bob',
				oneOf: [
					{ name: 'A', replies: { totalItems: 1 } },
					{ name: 'B', replies: { totalItems: 2 } },
					{ name: 'C', replies: { totalItems: 3 } },
				],
			},
			noteVisibility: 'specified',
			noteVisibleUserIds: ['uA'],
			audienceVisibility: 'specified',
			audienceVisibleUsers: [{ id: 'uA' }],
		});
		expect(shrunkRecipientsOnlyCheck.hasNarrower).toBe(false);

		const apNarrowSvc = new ApQuestionService(
			{} as any,
			{} as any,
			{ findOneBy: async () => ({ id: 'n1', userId: 'r1', visibility: 'specified', visibleUserIds: ['uA', 'uB'] }) } as any,
			{} as any,
			{} as any,
			{ logger: {} } as any,
			{ isUriLocal: () => false } as any,
			{} as any,
			{
				parseAudience: async () => ({
					visibility: 'specified',
					mentionedUsers: [],
					visibleUsers: [{ id: 'uA' }],
				}),
			} as any,
		);
		expect(await apNarrowSvc.hasNarrowerAudience({ id: 'https://remote.example/notes/q1', type: 'Question' }, { id: 'r1' } as any)).toBe(true);
	});

	test('ApInboxService updates Question note before poll when audience narrows and aborts on updateNote failure', async () => {
		const order: string[] = [];
		const makeInbox = (failUpdateNote: boolean) => {
			const inbox = Object.create(ApInboxService.prototype) as any;
			inbox.logger = { debug: jest.fn(), error: jest.fn(), warn: jest.fn(), info: jest.fn() };
			inbox.apResolverService = { createResolver: () => ({ resolve: async (x: any) => x }) };
			inbox.apNoteService = {
				hasNote: jest.fn(async () => true),
				updateNote: jest.fn(async () => {
					order.push('updateNote');
					if (failUpdateNote) throw new Error('narrowing rejected');
				}),
			};
			inbox.apQuestionService = {
				hasNarrowerAudience: jest.fn(async () => true),
				updateQuestion: jest.fn(async () => { order.push('updateQuestion'); }),
			};
			return inbox;
		};

		const okInbox = makeInbox(false);
		await okInbox.update({ id: 'r1' }, { object: { id: 'https://remote.example/q1', type: 'Question' } }, { resolve: async (x: any) => x });
		expect(order).toEqual(['updateNote', 'updateQuestion']);

		order.length = 0;
		const failInbox = makeInbox(true);
		await expect(
			failInbox.update({ id: 'r1' }, { object: { id: 'https://remote.example/q1', type: 'Question' } }, { resolve: async (x: any) => x }),
		).rejects.toThrow('narrowing rejected');
		expect(order).toEqual(['updateNote']);
	});

	test('preserves self-quote followers cap across lock re-check and cleans removed specified recipients', async () => {
		const localUser = { id: 'u1', host: null, username: 'alice', uri: null } as any;
		const quoteCap = createNoteEditHarness({
			note: { id: 'nq1', userId: 'u1', visibility: 'public', localOnly: false, channelId: null, replyId: null, renoteId: null, text: 'hi', cw: null, fileIds: [], attachedFileTypes: [], emojis: [], tags: [], reactions: {}, reactionAndUserPairCache: [], visibleUserIds: [], mentions: [], hasPoll: false },
		});
		await quoteCap.service.edit(localUser, 'nq1', {
			text: 'hi quoting followers',
			visibility: 'public',
			renote: { id: 'qf1', userId: 'u1', userHost: null, visibility: 'followers', renoteId: null, text: 'fo', cw: null, replyId: null, hasPoll: false, fileIds: [] } as any,
		});
		expect(quoteCap.updatedNotes[0]?.visibility).toBe('followers');
		expect(quoteCap.unindexedNotes).toHaveLength(1);
		expect(quoteCap.removedTimelines.some(([tl, id]) => tl === 'localTimeline' && id === 'nq1')).toBe(true);

		const remoteUser = { id: 'r1', host: 'remote.example', username: 'bob', uri: 'https://remote.example/users/bob' } as any;
		const dmShrink = createNoteEditHarness({
			note: { id: 'dm1', userId: 'r1', visibility: 'specified', localOnly: false, channelId: null, replyId: null, renoteId: null, text: 'same', cw: null, fileIds: [], attachedFileTypes: [], emojis: [], tags: [], reactions: {}, reactionAndUserPairCache: [], visibleUserIds: ['uA', 'uB'], mentions: ['uA', 'uB'], hasPoll: false },
		});
		(dmShrink.service as any).cacheService = { userProfileCache: { fetchMany: async () => [] } };
		await dmShrink.service.edit(remoteUser, 'dm1', {
			text: 'same',
			visibility: 'specified',
			visibleUsers: [{ id: 'uA', username: 'a', host: null } as any],
		});
		expect(dmShrink.updatedNotes[0]?.visibleUserIds).toEqual(['uA']);
		expect(dmShrink.removedTimelines).toEqual([
			['homeTimeline:uB', 'dm1'],
			['homeTimelineWithFiles:uB', 'dm1'],
		]);
	});

	test('notes/show skips history query for redacted notes and notes/versions enforces DM token scope', async () => {
		const findEdits = jest.fn(async () => [{ oldDate: new Date('2026-01-01T00:00:00Z'), updatedAt: new Date('2026-01-01T00:00:00Z'), text: 'secret', cw: null, fileIds: [], poll: null }]);
		const makeShow = (isHidden: boolean) => new NotesShowEndpoint(
			{
				createQueryBuilder: () => ({
					where() { return this; },
					innerJoinAndSelect() { return this; },
					getOne: async () => ({ id: 'n1', userId: 'u1', visibility: 'public', visibleUserIds: [], channelId: null, user: { requireSigninToViewContents: false } }),
				}),
			} as any,
			{ pack: async () => ({ id: 'n1', isHidden, history: [] }) } as any,
			{ generateVisibilityQuery() {}, generateBlockedUserQueryForNotes() {} } as any,
			{ markUserActive() {} } as any,
			{ find: findEdits } as any,
		);
		const hiddenRes = await makeShow(true).exec({ noteId: 'n1', withHistory: true }, { id: 'u2' } as any, null);
		expect(hiddenRes.history).toEqual([]);
		expect(findEdits).not.toHaveBeenCalled();

		const visibleRes = await makeShow(false).exec({ noteId: 'n1', withHistory: true }, { id: 'u2' } as any, null);
		expect(visibleRes.history).toHaveLength(1);
		expect(findEdits).toHaveBeenCalledTimes(1);

		const versions = new NotesVersionsEndpoint(
			{
				createQueryBuilder: () => ({
					where() { return this; },
					innerJoinAndSelect() { return this; },
					getOne: async () => ({ id: 'dm1', userId: 'u1', visibility: 'specified', visibleUserIds: ['u2'], channelId: null, user: { requireSigninToViewContents: false } }),
				}),
			} as any,
			{ getEdits: jest.fn(async () => []) } as any,
			{ generateVisibilityQuery() {}, generateBlockedUserQueryForNotes() {} } as any,
			{ checkNoteVisibilityAsync: async () => ({ accessible: true, redact: false, silence: false }) } as any,
		);
		await expect(
			versions.exec({ noteId: 'dm1' }, { id: 'u2' } as any, { permission: ['read:notes'] } as any),
		).rejects.toMatchObject({ code: 'NO_SUCH_NOTE' });
	});

	test('Connection blocks redacted note subscriptions and suppresses rich updated events', async () => {
		const createConn = (vis: { accessible: boolean, redact: boolean }, noteFound = true) => {
			const conn = Object.create(Connection.prototype) as any;
			conn.subscriber = new EventEmitter();
			conn.subscribingNotes = new CountingSet();
			conn.client = { user: { user: { id: 'viewer1', host: null } }, token: null };
			conn.notesRepository = { findOne: jest.fn(async () => (noteFound ? { id: 'n1' } : null)) };
			conn.noteVisibilityService = { checkNoteVisibilityAsync: jest.fn(async () => ({ ...vis, silence: false })) };
			conn.cacheService = { getUserRelation: jest.fn(async () => ({ isBlocked: false, isMuting: false, isMutingInstance: false, isFollowing: false })) };
			conn.timeService = { date: new Date('2026-01-02T00:00:00Z') };
			Object.defineProperty(conn, 'sendMessageToWs', { value: jest.fn(async () => {}) });
			Object.defineProperty(conn, 'disconnectNoteEvents', {
				value: jest.fn((noteId: string) => {
					conn.subscribingNotes.zero(noteId);
					conn.subscriber.off(`noteStream:${noteId}`, conn.onNoteStreamMessage);
				}),
			});
			return conn;
		};

		const redactedSub = createConn({ accessible: true, redact: true });
		await redactedSub.onSubscribeNote({ id: 'n1' });
		expect(redactedSub.subscriber.listenerCount('noteStream:n1')).toBe(0);
		expect(redactedSub.subscribingNotes.size).toBe(0);

		const redactedUpdate = createConn({ accessible: true, redact: true });
		redactedUpdate.subscribingNotes.add('n1');
		await redactedUpdate.onNoteStreamMessage({
			type: 'updated',
			body: { id: 'n1', userId: 'u1', visibility: 'public', previousVisibility: 'public', body: { text: 'secret' } },
		});
		expect(redactedUpdate.disconnectNoteEvents).toHaveBeenCalledWith('n1');
		expect(redactedUpdate.sendMessageToWs).not.toHaveBeenCalled();

		const narrowedUpdate = createConn({ accessible: false, redact: true });
		narrowedUpdate.subscribingNotes.add('n1');
		await narrowedUpdate.onNoteStreamMessage({
			type: 'updated',
			body: { id: 'n1', userId: 'u1', visibility: 'followers', previousVisibility: 'public', body: { text: 'secret' } },
		});
		expect(narrowedUpdate.disconnectNoteEvents).toHaveBeenCalledWith('n1');
		expect(narrowedUpdate.sendMessageToWs).toHaveBeenCalledWith('noteUpdated', {
			type: 'deleted',
			id: 'n1',
			body: { deletedAt: '2026-01-02T00:00:00.000Z' },
		});
	});
});
