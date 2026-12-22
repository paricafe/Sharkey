/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { describe, expect, test, jest } from '@jest/globals';
import { Brackets } from 'typeorm';
import { SearchService, isPgroongaQuerySyntaxError } from '@/core/SearchService.js';
import { UserSearchService } from '@/core/UserSearchService.js';
import { IdService } from '@/core/IdService.js';
import { PgroongaSearchInfrastructure1797400000000 } from '../../migration/1797400000000-PgroongaSearchInfrastructure.js';

type RecordedClause = { clause: string; params?: Record<string, unknown> };

function createQbRecorder() {
	const clauses: RecordedClause[] = [];
	const qb: Record<string, any> = {
		alias: 'note',
		select: jest.fn(() => qb),
		where: jest.fn((clause: unknown, params?: Record<string, unknown>) => {
			if (clause instanceof Brackets) {
				clause.whereFactory(qb as never);
			} else if (typeof clause === 'string') {
				clauses.push({ clause, params });
			}
			return qb;
		}),
		orWhere: jest.fn((clause: string, params?: Record<string, unknown>) => {
			clauses.push({ clause, params });
			return qb;
		}),
		andWhere: jest.fn((clause: unknown, params?: Record<string, unknown>) => {
			if (clause instanceof Brackets) {
				clause.whereFactory(qb as never);
			} else if (typeof clause === 'string') {
				clauses.push({ clause, params });
			}
			return qb;
		}),
		innerJoinAndSelect: jest.fn(() => qb),
		leftJoinAndSelect: jest.fn(() => qb),
		setParameters: jest.fn(() => qb),
		orderBy: jest.fn(() => qb),
		limit: jest.fn(() => qb),
		offset: jest.fn(() => qb),
		getQuery: jest.fn(() => 'SELECT prof.userId FROM user_profile prof'),
		getParameters: jest.fn(() => ({})),
		getMany: jest.fn(async () => []),
		clone: jest.fn(),
	};
	qb.clone.mockImplementation(() => {
		const cloned = createQbRecorder();
		cloned.clauses.push(...clauses);
		cloned.qb.getMany = qb.getMany;
		return cloned.qb;
	});
	return { qb, clauses };
}

describe('PgroongaSearchInfrastructure1797400000000 migration', () => {
	test('skips PGroonga index DDL cleanly when pgroonga extension is absent', async () => {
		const executed: string[] = [];
		const runner = {
			isTransactionActive: true,
			query: jest.fn(async (sql: string) => {
				executed.push(sql.trim().replace(/\s+/g, ' '));
				if (sql.includes('FROM pg_index')) return [];
				if (sql.includes('FROM pg_extension')) return [];
				return [];
			}),
		};

		const migration = new PgroongaSearchInfrastructure1797400000000();
		await migration.up(runner);

		expect(executed.some(s => s.startsWith('CREATE OR REPLACE FUNCTION note_search_text'))).toBe(true);
		expect(executed.some(s => s.includes('"IDX_note_reaction_userId_id"'))).toBe(true);
		expect(executed.some(s => s.includes('USING pgroonga'))).toBe(false);
	});

	test('reuses valid user/profile indexes, builds IDX_note_search_text CONCURRENTLY before dropping legacy note indexes, and is idempotent', async () => {
		const prevEnv = process.env.MISSKEY_MIGRATION_CREATE_INDEX_CONCURRENTLY;
		process.env.MISSKEY_MIGRATION_CREATE_INDEX_CONCURRENTLY = '1';
		try {
			const validIndexes = new Set([
				'"IDX_065d4d8f3b5adb4a08841eae3c"',
				'"IDX_fcb770976ff8240af5799e3ffc"',
				'"IDX_f27f5d88941e57442be75ba9c8"',
				'"IDX_7cc8d9b0ee7861b4e5dc86ad85"',
			]);
			const executed: string[] = [];
			const runner = {
				isTransactionActive: false,
				query: jest.fn(async (sql: string, params?: string[]) => {
					const normalized = sql.trim().replace(/\s+/g, ' ');
					executed.push(normalized);
					if (normalized.startsWith('SELECT indisvalid FROM pg_index')) {
						return validIndexes.has(params?.[0] ?? '') ? [{ indisvalid: true }] : [];
					}
					if (normalized.includes('FROM pg_extension')) {
						return [{ '?column?': 1 }];
					}
					if (normalized.includes('pg_options_to_table')) {
						if (params?.[0] === '"IDX_f27f5d88941e57442be75ba9c8"') {
							return [{ options: `'normalizers' = 'NormalizerNFKC150'` }];
						}
						return [{ options: null }];
					}
					if (normalized.startsWith('CREATE INDEX CONCURRENTLY "IDX_note_reaction_userId_id"')) {
						validIndexes.add('"IDX_note_reaction_userId_id"');
					}
					if (normalized.startsWith('CREATE INDEX CONCURRENTLY "IDX_note_search_text"')) {
						validIndexes.add('"IDX_note_search_text"');
					}
					if (normalized.startsWith('DROP INDEX CONCURRENTLY IF EXISTS "IDX_f27f5d88941e57442be75ba9c8"')) {
						validIndexes.delete('"IDX_f27f5d88941e57442be75ba9c8"');
					}
					if (normalized.startsWith('DROP INDEX CONCURRENTLY IF EXISTS "IDX_7cc8d9b0ee7861b4e5dc86ad85"')) {
						validIndexes.delete('"IDX_7cc8d9b0ee7861b4e5dc86ad85"');
					}
					return [];
				}),
			};

			const migration = new PgroongaSearchInfrastructure1797400000000();
			expect(migration.transaction).toBe(false);
			await migration.up(runner);

			expect(executed.some(s => s.includes('CREATE INDEX') && s.includes('"IDX_065d4d8f3b5adb4a08841eae3c"'))).toBe(false);
			expect(executed.some(s => s.includes('CREATE INDEX') && s.includes('"IDX_fcb770976ff8240af5799e3ffc"'))).toBe(false);

			const createNewIdxPos = executed.findIndex(s => s.startsWith('CREATE INDEX CONCURRENTLY "IDX_note_search_text"'));
			const dropOldTextPos = executed.findIndex(s => s.startsWith('DROP INDEX CONCURRENTLY IF EXISTS "IDX_f27f5d88941e57442be75ba9c8"'));
			const dropOldCwPos = executed.findIndex(s => s.startsWith('DROP INDEX CONCURRENTLY IF EXISTS "IDX_7cc8d9b0ee7861b4e5dc86ad85"'));
			expect(createNewIdxPos).toBeGreaterThan(-1);
			expect(executed[createNewIdxPos]).toContain(`WITH ('normalizers' = 'NormalizerNFKC150')`);
			expect(createNewIdxPos).toBeLessThan(dropOldTextPos);
			expect(createNewIdxPos).toBeLessThan(dropOldCwPos);

			// Second run is idempotent and does not rebuild valid indexes
			executed.length = 0;
			await migration.up(runner);
			expect(executed.some(s => s.startsWith('CREATE INDEX'))).toBe(false);

			// Rollback restores legacy note PGroonga indexes and drops IDX_note_search_text
			executed.length = 0;
			await migration.down(runner);
			expect(executed.some(s => s.startsWith('CREATE INDEX CONCURRENTLY "IDX_f27f5d88941e57442be75ba9c8"'))).toBe(true);
			expect(executed.some(s => s.startsWith('CREATE INDEX CONCURRENTLY "IDX_7cc8d9b0ee7861b4e5dc86ad85"'))).toBe(true);
			expect(executed.some(s => s.startsWith('DROP INDEX CONCURRENTLY IF EXISTS "IDX_note_search_text"'))).toBe(true);
		} finally {
			if (prevEnv === undefined) {
				delete process.env.MISSKEY_MIGRATION_CREATE_INDEX_CONCURRENTLY;
			} else {
				process.env.MISSKEY_MIGRATION_CREATE_INDEX_CONCURRENTLY = prevEnv;
			}
		}
	});
});

describe('UserSearchService.search provider dispatch', () => {
	function buildUserSearchService(provider?: 'sqlLike' | 'sqlPgroonga' | 'sqlTsvector' | 'meilisearch') {
		const userRecs: Array<ReturnType<typeof createQbRecorder>> = [];
		const profRecs: Array<ReturnType<typeof createQbRecorder>> = [];
		const service = new UserSearchService(
			(provider ? { fulltextSearch: { provider } } : {}) as never,
			{
				createQueryBuilder: jest.fn(() => {
					const rec = createQbRecorder();
					userRecs.push(rec);
					return rec.qb;
				}),
			} as never,
			{
				createQueryBuilder: jest.fn(() => {
					const rec = createQbRecorder();
					profRecs.push(rec);
					return rec.qb;
				}),
			} as never,
			{} as never,
			{} as never,
			{ validateLocalUsername: (v: string) => /^\w{1,20}$/.test(v) } as never,
			{ now: 1_700_000_000_000 } as never,
		);
		return { service, userRecs, profRecs };
	}

	test.each([undefined, 'sqlLike', 'sqlTsvector', 'meilisearch'] as const)(
		'uses ILIKE with escaped wildcards when provider is %s',
		async (provider) => {
			const { service, userRecs, profRecs } = buildUserSearchService(provider);
			await service.search('100%_test\\x', null, { limit: 10 });

			expect(userRecs[0]?.clauses).toContainEqual({
				clause: 'user.name ILIKE :query',
				params: { query: '%100\\%\\_test\\\\x%' },
			});
			expect(profRecs[0]?.clauses).toContainEqual({
				clause: 'prof.description ILIKE :query',
				params: { query: '%100\\%\\_test\\\\x%' },
			});
		},
	);

	test('uses PGroonga &@ operator only when provider is sqlPgroonga', async () => {
		const { service, userRecs, profRecs } = buildUserSearchService('sqlPgroonga');
		await service.search('paricafe', null, { limit: 10 });

		expect(userRecs[0]?.clauses).toContainEqual({
			clause: 'user.name &@ :query',
			params: { query: 'paricafe' },
		});
		expect(profRecs[0]?.clauses).toContainEqual({
			clause: 'prof.description &@ :query',
			params: { query: 'paricafe' },
		});
	});
});

describe('SearchService PGroonga windowing and syntax guard', () => {
	test('detects PGroonga syntax errors without swallowing unrelated errors', () => {
		expect(isPgroongaQuerySyntaxError({ code: '42601', message: 'pgroonga: syntax error' })).toBe(true);
		expect(isPgroongaQuerySyntaxError({ message: 'PGroonga: unclosed quote in query' })).toBe(true);
		expect(isPgroongaQuerySyntaxError(new Error('connection terminated unexpectedly'))).toBe(false);
	});

	test('expands time windows, hydrates candidate IDs, and returns [] on PGroonga syntax error', async () => {
		const now = 1_750_000_000_000;
		const idService = new IdService({ now } as never, { id: 'aid' } as never);
		const olderNoteId = idService.gen(now - 3 * 86_400_000);

		let cteCallCount = 0;
		let throwSyntaxError = false;
		const cteBuilder: Record<string, any> = {
			addCommonTableExpression: jest.fn(() => cteBuilder),
			select: jest.fn(() => cteBuilder),
			from: jest.fn(() => cteBuilder),
			orderBy: jest.fn(() => cteBuilder),
			limit: jest.fn(() => cteBuilder),
			getRawMany: jest.fn(async () => {
				if (throwSyntaxError) {
					const err = Object.assign(new Error('pgroonga: syntax error: unclosed quote'), { code: '42601' });
					throw err;
				}
				cteCallCount++;
				// First 24h window empty; second expanded window returns a match
				return cteCallCount === 2 ? [{ id: olderNoteId }] : [];
			}),
		};

		const rootRec = createQbRecorder();
		rootRec.qb.getMany = jest.fn(async () => [{ id: olderNoteId, text: 'hello shweet' }]);

		const service = new SearchService(
			{ fulltextSearch: { provider: 'sqlPgroonga' } } as never,
			null,
			{
				createQueryBuilder: jest.fn(() => rootRec.qb),
				manager: { createQueryBuilder: jest.fn(() => cteBuilder) },
			} as never,
			{} as never,
			{
				makePaginationQuery: (qb: unknown) => qb,
				generateVisibilityQuery: jest.fn(),
				generateBlockedHostQueryForNote: jest.fn(),
				generateSuspendedUserQueryForNote: jest.fn(),
				generateSilencedUserQueryForNotes: jest.fn(),
				generateMutedUserQueryForNotes: jest.fn(),
				generateBlockedUserQueryForNotes: jest.fn(),
			} as never,
			idService,
			{ getLogger: () => ({ info: jest.fn() }) } as never,
			{ now } as never,
		);

		const found = await service.searchNote('shweet', null, { filetype: 'image' }, { limit: 1 });
		expect(found).toHaveLength(1);
		expect(found[0]?.id).toBe(olderNoteId);
		expect(cteCallCount).toBe(2);
		expect(rootRec.clauses.some(c => c.clause.includes('"attachedFileTypes"'))).toBe(true);

		cteCallCount = 0;
		const partialPage = await service.searchNote('shweet', null, {}, { limit: 5 });
		expect(partialPage).toHaveLength(1);
		expect(cteCallCount).toBeGreaterThan(2);

		throwSyntaxError = true;
		const badQueryResult = await service.searchNote('"unclosed', null, {}, { limit: 5 });
		expect(badQueryResult).toEqual([]);
	});
});
