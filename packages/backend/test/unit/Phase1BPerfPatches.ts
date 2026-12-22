/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { EventEmitter } from 'events';
import { describe, expect, test, jest } from '@jest/globals';
import { testRe2 } from '@/misc/re2-cache.js';
import { MemoryKVCache } from '@/misc/cache.js';
import { ApiCallService } from '@/server/api/ApiCallService.js';
import { StreamingChannelFanout } from '@/server/api/stream/StreamingChannelFanout.js';
import { ApInboxService } from '@/core/activitypub/ApInboxService.js';
import type { FastifyRequest } from 'fastify';
import type { MiLocalUser, MiRemoteUser } from '@/models/User.js';

describe('testRe2 cache', () => {
	test('matches patterns, resets stateful lastIndex, and evicts beyond capacity', () => {
		expect(testRe2('^abc$', 'm', 'xyz\nabc\nxyz')).toBe(true);
		expect(testRe2('stateful', 'g', 'stateful')).toBe(true);
		expect(testRe2('stateful', 'g', 'stateful')).toBe(true);
		expect(testRe2('stateful', 'gy', 'missing')).toBe(false);
		expect(testRe2('stateful', 'gy', 'stateful')).toBe(true);

		for (let i = 0; i < 260; i++) {
			expect(testRe2(`pat-${i}`, 'i', `PAT-${i}`)).toBe(true);
		}
	});
});

describe('ApiCallService bounded IP logging', () => {
	test('deduplicates per-user IPs (fixing ips.has(ip)) and caps per-user and total user entries', async () => {
		const inserted: string[] = [];
		const queryBuilder = {
			insert: () => queryBuilder,
			values: (val: { userId: string; ip: string }) => {
				inserted.push(`${val.userId}/${val.ip}`);
				return queryBuilder;
			},
			orIgnore: () => queryBuilder,
			execute: async () => undefined,
		};
		const now = 1_700_000_000_000;
		// eslint-disable-next-line no-restricted-syntax
		const histories = new MemoryKVCache<Set<string>>('userIpHistories', { timeService: { now } as never }, {
			lifetime: 3_600_000,
			maxEntries: 3,
		});
		const service = Object.assign(Object.create(ApiCallService.prototype) as ApiCallService, {
			meta: { enableIpLogging: true },
			timeService: { date: new Date(now) },
			userIpHistories: histories,
			userIpsRepository: { createQueryBuilder: () => queryBuilder },
			logger: { warn: jest.fn() },
		});

		const logIp = (userId: string, ip: string) =>
			(service as unknown as { logIp: (req: FastifyRequest, u: MiLocalUser) => Promise<void> }).logIp(
				{ ip } as FastifyRequest,
				{ id: userId } as MiLocalUser,
			);

		await logIp('alice', '192.0.2.1');
		await logIp('alice', '192.0.2.1');
		await logIp('alice', '192.0.2.2');
		expect(inserted).toEqual(['alice/192.0.2.1', 'alice/192.0.2.2']);

		for (let i = 0; i < 33; i++) {
			await logIp('bob', `198.51.100.${i}`);
		}
		expect(histories.get('bob')!.size).toBe(32);
		expect(histories.get('bob')!.has('198.51.100.0')).toBe(false);

		await logIp('carol', '203.0.113.1');
		await logIp('dave', '203.0.113.2');
		expect(histories.get('alice')).toBeUndefined();
		expect(histories.get('dave')?.has('203.0.113.2')).toBe(true);
	});
});

describe('StreamingChannelFanout', () => {
	test('dispatches only to subscribed connections and cleans up on detach', () => {
		const fanout = new StreamingChannelFanout();
		const alice = new EventEmitter();
		const bob = new EventEmitter();
		const detachAlice = fanout.attach(alice);
		const detachBob = fanout.attach(bob);

		const onAlice = jest.fn();
		const onBob = jest.fn();
		alice.on('mainStream:alice', onAlice);
		bob.on('mainStream:bob', onBob);

		fanout.dispatch('mainStream:alice', { ok: true });
		expect(onAlice).toHaveBeenCalledTimes(1);
		expect(onBob).not.toHaveBeenCalled();
		expect(fanout.getSubscriberCount('mainStream:alice')).toBe(1);

		detachAlice();
		detachBob();
		expect(fanout.getSubscriberCount('mainStream:alice')).toBe(0);
	});
});

describe('ApInboxService stale actor refresh', () => {
	test('skips fresh actors (<24h) and coalesces concurrent stale actor refreshes', async () => {
		let resolvePending!: () => void;
		const pending = new Promise<void>(r => { resolvePending = r; });
		const updatePersonLazy = jest.fn(async (_actor: MiRemoteUser) => pending);
		const now = 1_700_100_000_000;

		const service = Object.assign(Object.create(ApInboxService.prototype), {
			staleActorRefreshes: new Set<string>(),
			logger: { debug: jest.fn(), warn: jest.fn(), error: jest.fn() },
			apPersonService: { updatePersonLazy },
			timeService: { now },
		}) as unknown as ApInboxService;

		const freshActor = { uri: 'https://remote.example/u/fresh', lastFetchedAt: new Date(now - 60_000) } as MiRemoteUser;
		await service.performActivity(freshActor, { type: 'Unknown' });
		expect(updatePersonLazy).not.toHaveBeenCalled();

		const staleActor = { uri: 'https://remote.example/u/stale', lastFetchedAt: new Date(now - 90_000_000) } as MiRemoteUser;
		const p1 = service.performActivity(staleActor, { type: 'Unknown' });
		const p2 = service.performActivity(staleActor, { type: 'Unknown' });
		await Promise.resolve();
		expect(updatePersonLazy).toHaveBeenCalledTimes(1);
		resolvePending();
		await Promise.all([p1, p2]);
	});
});
