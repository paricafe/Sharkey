/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { describe, expect, jest, test } from '@jest/globals';
import { SearchService } from '@/core/SearchService.js';
import { UserSearchService } from '@/core/UserSearchService.js';

function createMockQb(
	getRawManyImpl: () => Promise<any[]>,
	getManyImpl?: () => Promise<any[]>,
	getCountImpl?: () => Promise<number>,
	onAndWhere?: (w: any, p?: any) => void,
) {
	const qb: any = {
		_wheres: [] as string[],
		_params: {} as Record<string, unknown>,
		clone() {
			const c = createMockQb(getRawManyImpl, getManyImpl, getCountImpl, onAndWhere);
			c._wheres = [...this._wheres];
			c._params = { ...this._params };
			return c;
		},
		addCommonTableExpression() { return qb; },
		select() { return qb; },
		from() { return qb; },
		where(w: any, p?: any) {
			qb._wheres.push(typeof w === 'string' ? w : 'BRACKETS');
			if (p) Object.assign(qb._params, p);
			return qb;
		},
		andWhere(w: any, p?: any) {
			qb._wheres.push(typeof w === 'string' ? w : 'BRACKETS');
			if (p) Object.assign(qb._params, p);
			onAndWhere?.(w, p);
			return qb;
		},
		orderBy() { return qb; },
		addOrderBy() { return qb; },
		limit(n: number) { qb._limit = n; return qb; },
		offset(n: number) { qb._offset = n; return qb; },
		setParameters(p: any) { Object.assign(qb._params, p); return qb; },
		getQuery() { return 'SELECT sub'; },
		getParameters() { return qb._params; },
		getRawMany: jest.fn(getRawManyImpl),
		getMany: jest.fn(getManyImpl ?? (async () => [])),
		getCount: jest.fn(getCountImpl ?? (async () => 0)),
	};
	return qb;
}

describe('SearchService & UserSearchService Phase 1 optimizations', () => {
	test('fetchPgroongaNotes terminates via single probe when remaining history has <= batchSize matches', async () => {
		const rawCalls: number[] = [];
		const managerQb = {
			addCommonTableExpression() { return managerQb; },
			select() { return managerQb; },
			from() { return managerQb; },
			orderBy() { return managerQb; },
			limit(n: number) {
				rawCalls.push(n);
				return managerQb;
			},
			getRawMany: jest.fn(async () => {
				if (rawCalls.length === 1) return [];
				return [{ id: '9z' }, { id: '9a' }];
			}),
		};

		const hydratedIds: string[][] = [];
		const service = new SearchService(
			{ fulltextSearch: { provider: 'sqlPgroonga' } } as any,
			null,
			{ manager: { createQueryBuilder: () => managerQb } } as any,
			{} as any,
			{} as any,
			{ gen: (ts: number) => `id_${ts}`, parse: () => ({ date: new Date(1700000000000) }) } as any,
			{ getLogger: () => ({ info: jest.fn() }) } as any,
			{ now: 1700000000000 } as any,
		);

		const matches = createMockQb(async () => []);
		const query = createMockQb(async () => [], async () => [], undefined, (_w, p) => {
			if (p?.searchResultIds) hydratedIds.push(p.searchResultIds);
		});

		await (service as any).fetchPgroongaNotes(matches, query, {}, { limit: 10 });
		expect(rawCalls).toEqual([100, 101]);
		expect(hydratedIds).toEqual([['9z', '9a']]);
	});

	test('UserSearchService deduplicates description fallback on offset=0 and adjusts descOffset on offset>0', async () => {
		const userQueries: any[] = [];
		let userCall = 0;
		const usersRepo = {
			createQueryBuilder: (alias?: string) => {
				const callIndex = userCall++;
				const qb = createMockQb(
					async () => [],
					async () => {
						if (callIndex === 0) return [{ id: 'u1' }];
						if (callIndex === 1) return [{ id: 'u2' }];
						if (callIndex === 2) return [];
						return [{ id: 'u3' }];
					},
					async () => 2,
				);
				qb._alias = alias;
				userQueries.push(qb);
				return qb;
			},
		};
		const profilesRepo = {
			createQueryBuilder: () => createMockQb(async () => []),
		};
		const mutingsRepo = {
			createQueryBuilder: () => createMockQb(async () => []),
		};
		const service = new UserSearchService(
			{ fulltextSearch: { provider: 'sqlPgroonga' } } as any,
			usersRepo as any,
			profilesRepo as any,
			{} as any,
			mutingsRepo as any,
			{ validateLocalUsername: () => true } as any,
			{ now: 1700000000000 } as any,
		);

		const page0 = await service.search('alice', null, { limit: 5, offset: 0 });
		expect(page0.map(u => u.id)).toEqual(['u1', 'u2']);
		expect(userQueries[1]._wheres.some((w: string) => w.includes('NOT IN (:...matchedNameUserIds)'))).toBe(true);
		expect(userQueries[1]._params.matchedNameUserIds).toEqual(['u1']);

		const page1 = await service.search('alice', null, { limit: 5, offset: 5 });
		expect(page1.map(u => u.id)).toEqual(['u3']);
		const descQb = userQueries.find((q, i) => i >= 2 && q._alias === 'user' && q._wheres.some((w: string) => w.includes('NOT IN (SELECT sub)')));
		expect(descQb?._offset).toBe(3);
	});
});
