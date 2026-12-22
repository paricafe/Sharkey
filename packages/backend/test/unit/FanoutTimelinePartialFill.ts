/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { describe, expect, test, jest } from '@jest/globals';
import type { MiNote } from '@/models/Note.js';
import { FanoutTimelineEndpointService } from '@/core/FanoutTimelineEndpointService.js';

function makeNote(id: string, extra: Partial<MiNote> = {}): MiNote {
	return {
		id,
		userId: 'author-1',
		userHost: null,
		replyId: null,
		replyUserId: null,
		replyUserHost: null,
		renoteId: null,
		renoteUserId: null,
		renoteUserHost: null,
		channelId: null,
		fileIds: [],
		visibility: 'public',
		user: { isBot: false, isSuspended: false },
		...extra,
	} as unknown as MiNote;
}

function createService(opts: {
	redisIds: string[];
	notesById: Map<string, MiNote>;
}) {
	const queriedBatches: string[][] = [];

	const notesRepository = {
		createQueryBuilder: () => {
			let batchIds: string[] = [];
			const qb = {
				where: (_sql: string, params: { noteIds: string[] }) => {
					batchIds = [...params.noteIds];
					queriedBatches.push(batchIds);
					return qb;
				},
				andWhere: () => qb,
				leftJoinAndSelect: () => qb,
				getMany: async () => batchIds.map(id => opts.notesById.get(id)).filter((n): n is MiNote => n != null),
			};
			return qb;
		},
	};

	const fanoutTimelineService = {
		getMulti: jest.fn(async () => [opts.redisIds]),
	};

	const noteVisibilityService = {
		populate: jest.fn(async (notes: MiNote[]) => ({
			populatedNotes: notes.map(n => ({
				id: n.id,
				user: n.user,
				reply: null,
				renote: null,
				channel: null,
			})),
			populatedData: {},
		})),
		checkNoteVisibility: jest.fn(() => ({ accessible: true, silence: false })),
	};

	const service = new FanoutTimelineEndpointService(
		notesRepository as never,
		{ blockedHosts: [] } as never,
		{ packMany: jest.fn(async (notes: MiNote[]) => notes) } as never,
		{ findUserById: jest.fn(async () => ({ id: 'me-1' })) } as never,
		fanoutTimelineService as never,
		{
			isBlockedHost: () => false,
			isFederationAllowedHost: () => true,
		} as never,
		noteVisibilityService as never,
	);

	return { service, queriedBatches };
}

describe('FanoutTimelineEndpointService allowPartial Redis batch draining', () => {
	test('refills from remaining Redis IDs when first batch filters below limit without hitting dbFallback', async () => {
		const redisIds = Array.from({ length: 60 }, (_, idx) => `n${String(100 - idx).padStart(3, '0')}`);
		const notesById = new Map<string, MiNote>();
		for (let i = 0; i < redisIds.length; i++) {
			const id = redisIds[i];
			const isPureRenote = i < 10 && i >= 2;
			notesById.set(id, makeNote(id, isPureRenote ? { renoteId: 'orig-1', text: null } : { text: `note-${id}` }));
		}

		const { service, queriedBatches } = createService({ redisIds, notesById });
		const dbFallback = jest.fn(async () => [] as MiNote[]);

		const res = await service.getMiNotes({
			untilId: null,
			sinceId: null,
			limit: 10,
			allowPartial: true,
			me: { id: 'me-1' },
			useDbFallback: true,
			redisTimelines: ['homeTimeline:me-1'],
			excludePureRenotes: true,
			dbFallback,
		});

		expect(res).toHaveLength(10);
		expect(queriedBatches.length).toBeGreaterThan(1);
		expect(queriedBatches.length).toBeLessThanOrEqual(3);
		expect(dbFallback).not.toHaveBeenCalled();
	});

	test('caps allowPartial PK lookups at 3 batches under heavy filtering and skips dbFallback when non-empty', async () => {
		const redisIds = Array.from({ length: 300 }, (_, idx) => `n${String(500 - idx).padStart(3, '0')}`);
		const notesById = new Map<string, MiNote>();
		for (let i = 0; i < redisIds.length; i++) {
			const id = redisIds[i];
			const keep = i === 5 || i === 40;
			notesById.set(id, makeNote(id, keep ? { text: 'visible' } : { renoteId: 'orig-1', text: null }));
		}

		const { service, queriedBatches } = createService({ redisIds, notesById });
		const dbFallback = jest.fn(async () => [makeNote('n001', { text: 'fallback' })]);

		const res = await service.getMiNotes({
			untilId: null,
			sinceId: null,
			limit: 20,
			allowPartial: true,
			me: { id: 'me-1' },
			useDbFallback: true,
			redisTimelines: ['localTimeline'],
			excludePureRenotes: true,
			dbFallback,
		});

		expect(queriedBatches).toHaveLength(3);
		expect(res.map(n => n.id)).toEqual(['n495', 'n460']);
		expect(dbFallback).not.toHaveBeenCalled();
	});

	test('falls back to dbFallback when all Redis IDs are filtered out even with allowPartial', async () => {
		const redisIds = ['n010', 'n009', 'n008'];
		const notesById = new Map<string, MiNote>(
			redisIds.map(id => [id, makeNote(id, { renoteId: 'orig-1', text: null })]),
		);

		const { service } = createService({ redisIds, notesById });
		const fallbackNote = makeNote('n001', { text: 'db-fallback' });
		const dbFallback = jest.fn(async () => [fallbackNote]);

		const res = await service.getMiNotes({
			untilId: null,
			sinceId: null,
			limit: 10,
			allowPartial: true,
			me: { id: 'me-1' },
			useDbFallback: true,
			redisTimelines: ['homeTimeline:me-1'],
			excludePureRenotes: true,
			dbFallback,
		});

		expect(dbFallback).toHaveBeenCalledTimes(1);
		expect(res.map(n => n.id)).toEqual(['n001']);
	});
});
