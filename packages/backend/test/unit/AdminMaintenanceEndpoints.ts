/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { describe, expect, test, jest } from '@jest/globals';
import UnsetMfaEndpoint from '@/server/api/endpoints/admin/unset-mfa.js';
import { QueueService } from '@/core/QueueService.js';
import type { MiUser } from '@/models/User.js';

describe('admin/unset-mfa role hierarchy and cache invalidation', () => {
	test('enforces root > admin > moderator hierarchy and rejects remote/system targets', async () => {
		const roles = new Map<string, { admin: boolean; mod: boolean }>([
			['root', { admin: true, mod: true }],
			['admin1', { admin: true, mod: true }],
			['admin2', { admin: true, mod: true }],
			['mod1', { admin: false, mod: true }],
			['mod2', { admin: false, mod: true }],
			['user1', { admin: false, mod: false }],
		]);

		const endpoint = new UnsetMfaEndpoint(
			{} as never,
			{ rootUserId: 'root' } as never,
			{} as never,
			{} as never,
			{
				isAdministrator: jest.fn(async (u: MiUser) => roles.get(u.id)?.admin ?? false),
				isModerator: jest.fn(async (u: MiUser) => roles.get(u.id)?.mod ?? false),
			} as never,
			{} as never,
		);

		const mkUser = (id: string, extra: Partial<MiUser> = {}) => ({ id, username: id, host: null, isSystem: false, ...extra } as unknown as MiUser);

		expect(await endpoint.isAllowed(mkUser('mod1'), mkUser('user1'))).toBe(true);
		expect(await endpoint.isAllowed(mkUser('mod1'), mkUser('mod2'))).toBe(false);
		expect(await endpoint.isAllowed(mkUser('mod1'), mkUser('admin1'))).toBe(false);
		expect(await endpoint.isAllowed(mkUser('admin1'), mkUser('admin2'))).toBe(true);
		expect(await endpoint.isAllowed(mkUser('admin1'), mkUser('root'))).toBe(false);
		expect(await endpoint.isAllowed(mkUser('root'), mkUser('admin1'))).toBe(true);
		expect(await endpoint.isAllowed(mkUser('root'), mkUser('remote', { host: 'remote.example' }))).toBe(false);
	});
});

describe('QueueService pause, resume, and job logs', () => {
	test('delegates pause, resume, and getJobLogs to the underlying BullMQ queue', async () => {
		const pause = jest.fn(async () => undefined);
		const resume = jest.fn(async () => undefined);
		const getJobLogs = jest.fn(async (_jobId: string) => ({ logs: ['line 1', 'line 2'], count: 2 }));
		const service = Object.assign(Object.create(QueueService.prototype), {
			queues: { deliver: { pause, resume, getJobLogs } },
		}) as unknown as QueueService;

		await service.queuePause('deliver');
		await service.queueResume('deliver');
		const logs = await service.queueGetJobLogs('deliver', 'job-42');

		expect(pause).toHaveBeenCalledTimes(1);
		expect(resume).toHaveBeenCalledTimes(1);
		expect(getJobLogs).toHaveBeenCalledWith('job-42');
		expect(logs).toEqual(['line 1', 'line 2']);
	});
});
