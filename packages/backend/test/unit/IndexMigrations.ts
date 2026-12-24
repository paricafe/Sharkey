/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { afterEach, describe, expect, test } from '@jest/globals';
import { OptimizeCoreAndAuxiliaryIndexes1798100000000 } from '../../migration/1798100000000-OptimizeCoreAndAuxiliaryIndexes.js';
import { OptimizeChartUniqueIndexes1798100000001 } from '../../migration/1798100000001-OptimizeChartUniqueIndexes.js';
import { OptimizeNotePartialCompositeIndexes1798100000002 } from '../../migration/1798100000002-OptimizeNotePartialCompositeIndexes.js';
import { UserAndHashtagSearchIndexes1798100000003 } from '../../migration/1798100000003-UserAndHashtagSearchIndexes.js';

type IndexMeta = {
	tableName: string;
	isValid: boolean;
	isReady: boolean;
	isUnique: boolean;
	amName: string;
	isConstraintOwned: boolean;
	columns: string;
	hasPredicate: boolean;
};

function createCatalogQueryRunner(initial: {
	indexes: Record<string, IndexMeta>;
	constraints: Record<string, { tableName: string; columns: string[]; isValid: boolean; isReady: boolean }>;
	hasPgroonga?: boolean;
}) {
	const indexes = new Map<string, IndexMeta>(Object.entries(initial.indexes));
	const constraints = new Map(Object.entries(initial.constraints));
	const queries: string[] = [];
	const hasPgroonga = initial.hasPgroonga ?? true;

	const queryRunner = {
		isTransactionActive: false,
		async startTransaction() {
			this.isTransactionActive = true;
		},
		async commitTransaction() {
			this.isTransactionActive = false;
		},
		async rollbackTransaction() {
			this.isTransactionActive = false;
		},
		async query(sql: string, params?: unknown[]) {
			const normalized = sql.replace(/\s+/g, ' ').trim();
			queries.push(normalized);

			if (normalized.includes('pg_extension') && normalized.includes('pgroonga')) {
				return hasPgroonga ? [{ '?column?': 1 }] : [];
			}
			if (normalized.includes('SELECT indisvalid FROM pg_index')) {
				const name = String(params?.[0] ?? '').replace(/^"|"$/g, '');
				const meta = indexes.get(name);
				return meta ? [{ indisvalid: meta.isValid }] : [];
			}
			if (normalized.includes('FROM pg_class i') && normalized.includes('i.relname = $1')) {
				const name = String(params?.[0] ?? '');
				const meta = indexes.get(name);
				return meta ? [meta] : [];
			}
			if (normalized.includes('FROM pg_constraint cnst') && normalized.includes('cnst.conname = $2')) {
				const tableName = String(params?.[0] ?? '');
				const conName = String(params?.[1] ?? '');
				const entry = constraints.get(`${tableName}:${conName}`);
				if (!entry) return [];
				if (!normalized.includes('ORDER BY k.ord ASC')) {
					return entry.isValid ? [{ oid: 1 }] : [];
				}
				return entry.columns.map(columnName => ({
					columnName,
					isValid: entry.isValid,
					isReady: entry.isReady,
				}));
			}

			const dropMatch = normalized.match(/^DROP INDEX(?: CONCURRENTLY)? IF EXISTS "([^"]+)"$/);
			if (dropMatch) {
				indexes.delete(dropMatch[1]);
				return [];
			}

			const createMatch = normalized.match(/^CREATE (UNIQUE )?INDEX(?: CONCURRENTLY)? "([^"]+)" ON "([^"]+)" (?:USING (\w+) )?\(([^)]+)\)(?: WITH \([^)]+\))?( WHERE .+)?$/);
			if (createMatch) {
				const [, unique, name, tableName, amName, rawCols, predicate] = createMatch;
				const cols = rawCols
					.split(',')
					.map(c => c.trim().replace(/"/g, '').replace(/\s+(DESC|ASC|varchar_pattern_ops|pgroonga_varchar_full_text_search_ops_v2).*$/i, ''))
					.join(',');
				indexes.set(name, {
					tableName,
					isValid: true,
					isReady: true,
					isUnique: Boolean(unique),
					amName: amName || 'btree',
					isConstraintOwned: false,
					columns: cols,
					hasPredicate: Boolean(predicate),
				});
				return [];
			}

			const dropConMatch = normalized.match(/^ALTER TABLE "([^"]+)" DROP CONSTRAINT "([^"]+)"$/);
			if (dropConMatch) {
				constraints.delete(`${dropConMatch[1]}:${dropConMatch[2]}`);
				return [];
			}

			const addConMatch = normalized.match(/^ALTER TABLE "([^"]+)" ADD CONSTRAINT "([^"]+)" UNIQUE USING INDEX "([^"]+)"$/);
			if (addConMatch) {
				const [, tableName, conName, idxName] = addConMatch;
				const meta = indexes.get(idxName);
				if (!meta) throw new Error(`missing tmp index ${idxName}`);
				meta.isConstraintOwned = true;
				constraints.set(`${tableName}:${conName}`, {
					tableName,
					columns: meta.columns.split(','),
					isValid: true,
					isReady: true,
				});
				return [];
			}

			return [];
		},
	};

	return { queryRunner, queries, indexes, constraints };
}

describe('Phase 1 lock-safe index migrations', () => {
	const originalEnv = process.env.MISSKEY_MIGRATION_CREATE_INDEX_CONCURRENTLY;

	afterEach(() => {
		if (originalEnv === undefined) {
			delete process.env.MISSKEY_MIGRATION_CREATE_INDEX_CONCURRENTLY;
		} else {
			process.env.MISSKEY_MIGRATION_CREATE_INDEX_CONCURRENTLY = originalEnv;
		}
	});

	test('OptimizeCoreAndAuxiliaryIndexes is idempotent and enforces -t none on concurrent down()', async () => {
		process.env.MISSKEY_MIGRATION_CREATE_INDEX_CONCURRENTLY = '1';
		const migration = new OptimizeCoreAndAuxiliaryIndexes1798100000000();
		expect(migration.transaction).toBe(false);

		const ctx = createCatalogQueryRunner({
			indexes: {
				IDX_note_reaction_userId_id: { tableName: 'note_reaction', isValid: true, isReady: true, isUnique: false, amName: 'btree', isConstraintOwned: false, columns: 'userId,id', hasPredicate: false },
				IDX_d4ebdef929896d6dc4a3c5bb48: { tableName: 'note', isValid: true, isReady: true, isUnique: false, amName: 'btree', isConstraintOwned: false, columns: 'threadId', hasPredicate: false },
				IDX_5108098457488634a4768e1d12: { tableName: 'following', isValid: true, isReady: true, isUnique: false, amName: 'btree', isConstraintOwned: false, columns: 'notify', hasPredicate: false },
				IDX_47f4b1892f5d6ba8efb3057d81: { tableName: 'note_favorite', isValid: true, isReady: true, isUnique: false, amName: 'btree', isConstraintOwned: false, columns: 'userId', hasPredicate: false },
				IDX_fa99d777623947a5b05f394cae: { tableName: 'user', isValid: true, isReady: true, isUnique: false, amName: 'btree', isConstraintOwned: false, columns: 'tags', hasPredicate: false },
			},
			constraints: {
				'user:UQ_a854e557b1b14814750c7c7b0c9': { tableName: 'user', columns: ['token'], isValid: true, isReady: true },
			},
		});

		await migration.up(ctx.queryRunner);
		expect(ctx.indexes.has('IDX_d4ebdef929896d6dc4a3c5bb48')).toBe(false);
		expect(ctx.indexes.get('IDX_USER_TAGS')?.amName).toBe('gin');
		expect(ctx.indexes.get('IDX_following_notify_followee')?.hasPredicate).toBe(true);
		expect(ctx.indexes.get('IDX_note_favorite_userId_id')?.columns).toBe('userId,id');

		const countBeforeRerun = ctx.queries.length;
		await migration.up(ctx.queryRunner);
		expect(ctx.queries.slice(countBeforeRerun).some(q => q.startsWith('CREATE ') || q.startsWith('DROP '))).toBe(false);

		ctx.queryRunner.isTransactionActive = true;
		await expect(migration.down(ctx.queryRunner)).rejects.toThrow('-t none');
		ctx.queryRunner.isTransactionActive = false;
		await migration.down(ctx.queryRunner);
		expect(ctx.indexes.has('IDX_d4ebdef929896d6dc4a3c5bb48')).toBe(true);
		expect(ctx.indexes.has('IDX_USER_TAGS')).toBe(false);
	});

	test('OptimizeChartUniqueIndexes reorders grouped constraints to (group,date) and keeps per_user_pv date index', async () => {
		const nonGrouped = [
			['__chart__federation', 'UQ_36cb699c49580d4e6c2e6159f97', 'IDX_36cb699c49580d4e6c2e6159f9'],
			['__chart_day__federation', 'UQ_617a8fe225a6e701d89e02d2c74', 'IDX_617a8fe225a6e701d89e02d2c7'],
			['__chart__notes', 'UQ_42eb716a37d381cdf566192b2be', 'IDX_42eb716a37d381cdf566192b2b'],
			['__chart_day__notes', 'UQ_1a527b423ad0858a1af5a056d43', 'IDX_1a527b423ad0858a1af5a056d4'],
			['__chart__users', 'UQ_845254b3eaf708ae8a6cac30265', 'IDX_845254b3eaf708ae8a6cac3026'],
			['__chart_day__users', 'UQ_cad6e07c20037f31cdba8a350c3', 'IDX_cad6e07c20037f31cdba8a350c'],
			['__chart__active_users', 'UQ_0ad37b7ef50f4ddc84363d7ccca', 'IDX_0ad37b7ef50f4ddc84363d7ccc'],
			['__chart_day__active_users', 'UQ_d5954f3df5e5e3bdfc3c03f3906', 'IDX_d5954f3df5e5e3bdfc3c03f390'],
			['__chart__drive', 'UQ_13565815f618a1ff53886c5b28a', 'IDX_13565815f618a1ff53886c5b28'],
			['__chart_day__drive', 'UQ_0b60ebb3aa0065f10b0616c1171', 'IDX_0b60ebb3aa0065f10b0616c117'],
			['__chart__ap_request', 'UQ_e56f4beac5746d44bc3e19c80d0', 'IDX_e56f4beac5746d44bc3e19c80d'],
			['__chart_day__ap_request', 'UQ_a848f66d6cec11980a5dd595822', 'IDX_a848f66d6cec11980a5dd59582'],
		];
		const grouped = [
			['__chart__instance', 'UQ_39ee857ab2f23493037c6b66311', 'IDX_39ee857ab2f23493037c6b6631'],
			['__chart_day__instance', 'UQ_fea7c0278325a1a2492f2d6acbf', 'IDX_fea7c0278325a1a2492f2d6acb'],
			['__chart__per_user_notes', 'UQ_5048e9daccbbbc6d567bb142d34', 'IDX_5048e9daccbbbc6d567bb142d3'],
			['__chart_day__per_user_notes', 'UQ_c5545d4b31cdc684034e33b81c3', 'IDX_c5545d4b31cdc684034e33b81c'],
			['__chart__per_user_reaction', 'UQ_229a41ad465f9205f1f57032910', 'IDX_229a41ad465f9205f1f5703291'],
			['__chart_day__per_user_reaction', 'UQ_d54b653660d808b118e36c184c0', 'IDX_d54b653660d808b118e36c184c'],
			['__chart__per_user_following', 'UQ_b77d4dd9562c3a899d9a286fcd7', 'IDX_b77d4dd9562c3a899d9a286fcd'],
			['__chart_day__per_user_following', 'UQ_e4849a3231f38281280ea4c0eee', 'IDX_e4849a3231f38281280ea4c0ee'],
			['__chart__per_user_drive', 'UQ_30bf67687f483ace115c5ca6429', 'IDX_30bf67687f483ace115c5ca642'],
			['__chart_day__per_user_drive', 'UQ_62aa5047b5aec92524f24c701d7', 'IDX_62aa5047b5aec92524f24c701d'],
			['__chart__per_user_pv', 'UQ_f2a56da57921ca8439f45c1d95f', 'IDX_f2a56da57921ca8439f45c1d95'],
			['__chart_day__per_user_pv', 'UQ_f221e45cfac5bea0ce0f3149fbb', 'IDX_f221e45cfac5bea0ce0f3149fb'],
		];

		const indexes: Record<string, IndexMeta> = {};
		const constraints: Record<string, { tableName: string; columns: string[]; isValid: boolean; isReady: boolean }> = {};
		for (const [table, uq, idx] of nonGrouped) {
			constraints[`${table}:${uq}`] = { tableName: table, columns: ['date'], isValid: true, isReady: true };
			indexes[idx] = { tableName: table, isValid: true, isReady: true, isUnique: true, amName: 'btree', isConstraintOwned: false, columns: 'date', hasPredicate: false };
		}
		for (const [table, uq, idx] of grouped) {
			constraints[`${table}:${uq}`] = { tableName: table, columns: ['date', 'group'], isValid: true, isReady: true };
			indexes[idx] = { tableName: table, isValid: true, isReady: true, isUnique: true, amName: 'btree', isConstraintOwned: false, columns: 'date,group', hasPredicate: false };
		}

		const ctx = createCatalogQueryRunner({ indexes, constraints });
		const migration = new OptimizeChartUniqueIndexes1798100000001();
		await migration.up(ctx.queryRunner);

		expect(ctx.constraints.get('__chart__instance:UQ_39ee857ab2f23493037c6b66311')?.columns).toEqual(['group', 'date']);
		expect(ctx.indexes.get('IDX_aef09ce076ce10635ba931b9e3')?.columns).toBe('date');
		expect(ctx.indexes.get('IDX_f97f4b3e36e187bf37d66e61fd')?.columns).toBe('date');
		expect(ctx.indexes.has('IDX_36cb699c49580d4e6c2e6159f9')).toBe(false);
	});

	test('OptimizeNotePartialCompositeIndexes creates partial indexes before dropping legacy indexes', async () => {
		const ctx = createCatalogQueryRunner({
			indexes: {
				IDX_f22169eb10657bded6d875ac8f: { tableName: 'note', isValid: true, isReady: true, isUnique: false, amName: 'btree', isConstraintOwned: false, columns: 'channelId', hasPredicate: false },
				IDX_17cb3553c700a4985dff5a30ff: { tableName: 'note', isValid: true, isReady: true, isUnique: false, amName: 'btree', isConstraintOwned: false, columns: 'replyId', hasPredicate: false },
				IDX_52ccc804d7c69037d558bac4c9: { tableName: 'note', isValid: true, isReady: true, isUnique: false, amName: 'btree', isConstraintOwned: false, columns: 'renoteId', hasPredicate: false },
			},
			constraints: {},
		});
		const migration = new OptimizeNotePartialCompositeIndexes1798100000002();
		await migration.up(ctx.queryRunner);
		expect(ctx.indexes.get('IDX_note_channelId_id')?.hasPredicate).toBe(true);
		expect(ctx.indexes.get('IDX_note_local_public_id')?.hasPredicate).toBe(true);
		expect(ctx.indexes.has('IDX_f22169eb10657bded6d875ac8f')).toBe(false);
		expect(ctx.queries.some(q => q === 'ANALYZE "note"')).toBe(true);
	});

	test('UserAndHashtagSearchIndexes creates pattern and PGroonga indexes', async () => {
		const ctx = createCatalogQueryRunner({ indexes: {}, constraints: {}, hasPgroonga: true });
		const migration = new UserAndHashtagSearchIndexes1798100000003();
		await migration.up(ctx.queryRunner);
		expect(ctx.indexes.has('IDX_user_usernameLower_pattern')).toBe(true);
		expect(ctx.indexes.has('IDX_hashtag_name_pattern')).toBe(true);
		expect(ctx.indexes.get('IDX_user_usernameLower_pgroonga')?.amName).toBe('pgroonga');
		await migration.down(ctx.queryRunner);
		expect(ctx.indexes.size).toBe(0);
	});
});
