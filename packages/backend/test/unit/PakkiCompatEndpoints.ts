/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { describe, expect, test, jest } from '@jest/globals';
import NotesUpdateEndpoint from '@/server/api/endpoints/notes/update.js';
import FollowingListEndpoint from '@/server/api/endpoints/following/list.js';
import DriveFilesMoveBulkEndpoint from '@/server/api/endpoints/drive/files/move-bulk.js';
import FlashSearchEndpoint from '@/server/api/endpoints/flash/search.js';
import { DriveService } from '@/core/DriveService.js';
import type { MiLocalUser } from '@/models/User.js';

const mkLocalUser = (id = 'user1'): MiLocalUser => ({
	id,
	username: id,
	host: null,
} as unknown as MiLocalUser);

describe('Phase 6 Pakki compatibility endpoints', () => {
	test('notes/update enforces author ownership, rejects empty content, and delegates to NoteEditService.edit', async () => {
		const existingNote = {
			id: 'note1',
			userId: 'user1',
			text: 'Old text',
			cw: null,
			fileIds: [],
			visibleUserIds: [],
			renoteId: null,
			replyId: null,
			channelId: null,
			hasPoll: false,
			localOnly: true,
			reactionAcceptance: 'likeOnly',
			visibility: 'home',
		};
		const edit = jest.fn(async (_me: unknown, _id: string, opts: Record<string, unknown>) => ({
			...existingNote,
			text: opts.text,
			cw: opts.cw,
		}));
		const pack = jest.fn(async (n: Record<string, unknown>) => ({ id: n.id, text: n.text, cw: n.cw }));
		const markUserActive = jest.fn();

		const endpoint = new NotesUpdateEndpoint(
			{ maxNoteLength: 3000, maxCwLength: 500 } as never,
			{ findBy: jest.fn(async () => []) } as never,
			{ findOneBy: jest.fn(async ({ id }: { id: string }) => (id === 'note1' ? existingNote : null)) } as never,
			{} as never,
			{} as never,
			{} as never,
			{ pack } as never,
			{ edit } as never,
			{ now: 1_700_000_000_000 } as never,
			{ markUserActive } as never,
		);

		// Rejects non-author
		await expect(
			endpoint.exec({ noteId: 'note1', text: 'Hijack' }, mkLocalUser('attacker'), null),
		).rejects.toMatchObject({ code: 'YOU_ARE_NOT_THE_AUTHOR' });

		// Rejects empty note without files/poll/renote
		await expect(
			endpoint.exec({ noteId: 'note1', text: '   ' }, mkLocalUser('user1'), null),
		).rejects.toMatchObject({ code: 'EMPTY_NOTE' });

		// Delegates valid edit to Sharkey's NoteEditService.edit preserving visibility & localOnly
		const res = await endpoint.exec(
			{ noteId: 'note1', text: 'Updated via Pakki', cw: 'spoiler' },
			mkLocalUser('user1'),
			null,
		);
		expect(edit).toHaveBeenCalledWith(
			expect.objectContaining({ id: 'user1' }),
			'note1',
			expect.objectContaining({
				text: 'Updated via Pakki',
				cw: 'spoiler',
				localOnly: true,
				reactionAcceptance: 'likeOnly',
				visibility: 'home',
			}),
		);
		expect(markUserActive).toHaveBeenCalledTimes(1);
		expect(res).toEqual({
			updatedNote: { id: 'note1', text: 'Updated via Pakki', cw: 'spoiler' },
		});
	});

	test('following/list applies notify IS NOT NULL filter when notification=true', async () => {
		const whereClauses: string[] = [];
		const qb = {
			andWhere: jest.fn((clause: string) => {
				whereClauses.push(clause);
				return qb;
			}),
			innerJoinAndSelect: jest.fn(() => qb),
			limit: jest.fn(() => qb),
			getMany: jest.fn(async () => [{ id: 'f1' }]),
		};
		const packMany = jest.fn(async (rows: unknown[], _me: unknown, _opts: unknown) => rows);

		const endpoint = new FollowingListEndpoint(
			{ createQueryBuilder: jest.fn(() => qb) } as never,
			{ packMany } as never,
			{ makePaginationQuery: jest.fn(() => qb) } as never,
		);

		await endpoint.exec({ limit: 20, notification: true }, mkLocalUser('user1'), null);
		expect(whereClauses).toContain('following.followerId = :userId');
		expect(whereClauses).toContain('following.notify IS NOT NULL');
		expect(packMany).toHaveBeenCalledWith([{ id: 'f1' }], expect.objectContaining({ id: 'user1' }), { populateFollowee: true });
	});

	test('drive/files/move-bulk updates owned files and maps NoSuchFolderError to NO_SUCH_FOLDER', async () => {
		const files = [{ id: 'file1', userId: 'user1' }, { id: 'file2', userId: 'user1' }];
		const updateFile = jest.fn(async (_file: unknown, _opts: unknown, _me: unknown) => undefined);
		const endpoint = new DriveFilesMoveBulkEndpoint(
			{ findBy: jest.fn(async () => files) } as never,
			{ updateFile } as never,
		);

		await endpoint.exec({ fileIds: ['file1', 'file2'], folderId: 'folder9' }, mkLocalUser('user1'), null);
		expect(updateFile).toHaveBeenCalledTimes(2);
		expect(updateFile).toHaveBeenCalledWith(files[0], { folderId: 'folder9' }, expect.objectContaining({ id: 'user1' }));

		const failingEndpoint = new DriveFilesMoveBulkEndpoint(
			{ findBy: jest.fn(async () => [files[0]]) } as never,
			{
				updateFile: jest.fn(async () => {
					throw new DriveService.NoSuchFolderError();
				}),
			} as never,
		);
		await expect(
			failingEndpoint.exec({ fileIds: ['file1'], folderId: 'missing' }, mkLocalUser('user1'), null),
		).rejects.toMatchObject({ code: 'NO_SUCH_FOLDER' });
	});

	test('flash/search filters public flashes and escapes LIKE wildcards', async () => {
		const whereCalls: Array<{ sql: unknown; params?: Record<string, unknown> }> = [];
		const qb = {
			andWhere: jest.fn((sql: unknown, params?: Record<string, unknown>) => {
				if (typeof sql === 'object' && sql !== null && 'whereFactory' in sql) {
					const subQb = {
						where: jest.fn((s: string, p?: Record<string, unknown>) => {
							whereCalls.push({ sql: s, params: p });
							return subQb;
						}),
						orWhere: jest.fn((s: string, p?: Record<string, unknown>) => {
							whereCalls.push({ sql: s, params: p });
							return subQb;
						}),
					};
					(sql as { whereFactory: (q: typeof subQb) => void }).whereFactory(subQb);
				} else {
					whereCalls.push({ sql, params });
				}
				return qb;
			}),
			skip: jest.fn(() => qb),
			take: jest.fn(() => qb),
			getMany: jest.fn(async () => [{ id: 'fl1' }]),
		};

		const endpoint = new FlashSearchEndpoint(
			{ createQueryBuilder: jest.fn(() => qb) } as never,
			{ packMany: jest.fn(async (rows: unknown[]) => rows) } as never,
			{ makePaginationQuery: jest.fn(() => qb) } as never,
		);

		const res = await endpoint.exec({ query: '100%_game\\test', limit: 5 }, null, null);
		expect(res).toEqual([{ id: 'fl1' }]);
		expect(whereCalls).toContainEqual({ sql: 'flash.visibility = :visibility', params: { visibility: 'public' } });
		expect(whereCalls).toContainEqual({
			sql: 'flash.title ILIKE :q ESCAPE \'\\\'',
			params: { q: '%100\\%\\_game\\\\test%' },
		});
	});
});
