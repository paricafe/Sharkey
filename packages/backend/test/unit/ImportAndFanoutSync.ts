/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import * as fsp from 'node:fs/promises';
import { describe, expect, test, jest } from '@jest/globals';
import { ImportNotesProcessorService } from '@/queue/processors/ImportNotesProcessorService.js';
import { FanoutTimelineService } from '@/core/FanoutTimelineService.js';

describe('FanoutTimelineService upsert and remove', () => {
	test('removes all duplicate note occurrences and upserts recent notes to timeline head', async () => {
		const lrem = jest.fn(async (_key: string, _count: number, _id: string) => 1);
		const lpush = jest.fn((_key: string, _id: string) => undefined);
		const ltrim = jest.fn((_key: string, _start: number, _stop: number) => undefined);
		const exec = jest.fn(async () => []);
		const redis = {
			lrem,
			lindex: jest.fn(async () => null),
			lpush: jest.fn(async () => 1),
			ltrim: jest.fn(async () => 'OK'),
			pipeline: () => ({ lpush, ltrim, exec }),
		};
		const now = Date.now();
		const service = new FanoutTimelineService(
			redis as never,
			{ parse: () => ({ date: new Date(now - 5_000) }) } as never,
			{ now } as never,
		);

		await service.upsert('localTimelineWithFiles', 'note-1', 500);
		expect(lrem).toHaveBeenCalledWith('list:localTimelineWithFiles', 0, 'note-1');
		expect(lpush).toHaveBeenCalledWith('list:localTimelineWithFiles', 'note-1');

		await service.remove('localTimelineWithFiles', 'note-1');
		expect(lrem).toHaveBeenCalledWith('list:localTimelineWithFiles', 0, 'note-1');
	});
});

describe('ImportNotesProcessorService Misskey archive import', () => {
	test('preserves polls, quotes, quote replies, and orphan replies while skipping pure renotes and blank notes', async () => {
		const logger = { info: jest.fn(), debug: jest.fn(), warn: jest.fn(), error: jest.fn() };
		const persistedNotes = new Map<string, { id: string; text: string | undefined; poll?: unknown; replyId: string | null }>();
		const enqueuedJobs: Array<{ user: { id: string }; target: any; note: string | null }> = [];
		let nextNoteId = 1;

		const archive = {
			notes: [
				{ id: 'normal', createdAt: '2026-01-01T00:00:00Z', text: 'control', visibility: 'public', files: [] },
				{ id: 'poll-only', createdAt: '2026-01-02T00:00:00Z', text: null, visibility: 'public', files: [], poll: { choices: ['A', 'B'], multiple: false, expiresAt: null } },
				{ id: 'quote', createdAt: '2026-01-03T00:00:00Z', text: 'my quote', renoteId: 'external', visibility: 'public', files: [] },
				{ id: 'quote-child', createdAt: '2026-01-04T00:00:00Z', text: 'my follow-up', replyId: 'quote', visibility: 'public', files: [] },
				{ id: 'orphan-reply', createdAt: '2026-01-05T00:00:00Z', text: 'my reply', replyId: 'external', visibility: 'public', files: [] },
				{ id: 'pure-renote', createdAt: '2026-01-06T00:00:00Z', text: null, renoteId: 'external', visibility: 'public', files: [] },
				{ id: 'renote-child', createdAt: '2026-01-07T00:00:00Z', text: 'after renote', replyId: 'pure-renote', visibility: 'public', files: [] },
				{ id: 'blank', createdAt: '2026-01-08T00:00:00Z', text: null, visibility: 'public', files: [] },
			],
		};

		const service = new ImportNotesProcessorService(
			{} as never,
			{ findOneBy: jest.fn(async () => ({ id: 'alice' })) } as never,
			{ findOneBy: jest.fn(async () => ({ id: 'file', name: 'notes.json', url: 'https://files.example/notes.json' })) } as never,
			{ findOneBy: jest.fn(async () => ({ id: 'imports' })) } as never,
			{ findOneBy: jest.fn(async ({ id }: { id: string }) => persistedNotes.get(id) ?? null) } as never,
			{
				createImportKeyNotesToDbJob: jest.fn((user: { id: string }, targets: any[], parentNoteId: string | null) => {
					for (const target of targets) {
						enqueuedJobs.push({ user: { id: user.id }, target, note: parentNoteId });
					}
				}),
			} as never,
			{
				import: jest.fn(async (_user: unknown, payload: { reply: { id: string } | null; text?: string; poll?: unknown }) => {
					const created = {
						id: `imported-${nextNoteId++}`,
						text: payload.text,
						poll: payload.poll,
						replyId: payload.reply?.id ?? null,
					};
					persistedNotes.set(created.id, created);
					return created;
				}),
			} as never,
			{} as never,
			{} as never,
			{} as never,
			{} as never,
			{} as never,
			{ logger: { createSubLogger: () => logger } } as never,
			{} as never,
		);

		jest.spyOn(service as any, 'downloadUrl').mockImplementation(async (...args: unknown[]) => {
			await fsp.writeFile(args[1] as string, JSON.stringify(archive));
		});

		await service.process({ data: { user: { id: 'alice' }, fileId: 'file', source: 'Misskey' } } as never);
		while (enqueuedJobs.length > 0) {
			const nextJob = enqueuedJobs.shift()!;
			await service.processKeyNotesToDb({ data: nextJob } as never);
		}

		const saved = [...persistedNotes.values()];
		expect(saved.map(n => n.text)).toEqual(['control', undefined, 'my quote', 'my reply', 'my follow-up', 'after renote']);
		const pollNote = saved.find(n => n.text === undefined);
		expect(pollNote?.poll).toEqual({ choices: ['A', 'B'], multiple: false, expiresAt: null });
		const quoteNote = saved.find(n => n.text === 'my quote');
		const quoteChild = saved.find(n => n.text === 'my follow-up');
		expect(quoteChild?.replyId).toBe(quoteNote?.id);
	});
});
