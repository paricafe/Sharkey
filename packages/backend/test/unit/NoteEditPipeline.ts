/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { describe, expect, jest, test } from '@jest/globals';
import {
	NoteEditService,
	NOTE_CANNOT_CHANGE_VISIBILITY_ERROR_ID,
	NOTE_CANNOT_TOGGLE_POLL_ERROR_ID,
	NOTE_RESTRICTED_BY_ROLE_ERROR_ID,
	canNarrowLocalNoteVisibility,
} from '@/core/NoteEditService.js';
import { SearchService } from '@/core/SearchService.js';
import { EndedPollNotificationProcessorService } from '@/queue/processors/EndedPollNotificationProcessorService.js';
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
});
