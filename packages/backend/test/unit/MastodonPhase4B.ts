/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import Fastify from 'fastify';
import { describe, expect, jest, test } from '@jest/globals';
import { Misskey } from 'megalodon';
import { ApiStatusMastodon } from '@/server/api/mastodon/endpoints/status.js';
import type { MiAccessToken } from '@/models/AccessToken.js';
import type { MiDriveFile } from '@/models/DriveFile.js';
import type { MiLocalUser, MiUser } from '@/models/User.js';

interface TestHarnessOptions {
	me?: MiLocalUser | null;
	token?: MiAccessToken | null;
	files?: MiDriveFile[];
	notes?: Record<string, any>;
	mentionedUsers?: MiUser[];
	postStatusImpl?: (text: string, options: any) => Promise<any>;
	editStatusImpl?: (id: string, options: any) => Promise<any>;
}

async function createTestHarness(opts: TestHarnessOptions = {}) {
	const me = opts.me === undefined
		? ({ id: 'me-1', username: 'me', host: null } as unknown as MiLocalUser)
		: opts.me;
	const token = opts.token ?? null;
	const fileMap = new Map<string, MiDriveFile>((opts.files ?? []).map(f => [f.id, { ...f }]));
	const callOrder: string[] = [];

	const postStatus = jest.fn(async (text: string, options: any) => {
		callOrder.push('postStatus');
		if (opts.postStatusImpl) return await opts.postStatusImpl(text, options);
		return { data: { id: 'created-1', content: text, options } };
	});
	const editStatus = jest.fn(async (id: string, options: any) => {
		callOrder.push('editStatus');
		if (opts.editStatusImpl) return await opts.editStatusImpl(id, options);
		return { data: { id, options } };
	});

	const client = {
		postStatus,
		editStatus,
	};

	const clientService = {
		getAuthContext: jest.fn(async () => ({ client, me, token })),
		getAuthClient: jest.fn(async () => ({ client, me })),
		getAuth: jest.fn(async () => me),
		getClient: jest.fn(() => client),
	};

	const notesMap = opts.notes ?? {};
	const mastodonDataService = {
		getNote: jest.fn(async (id: string) => notesMap[id] ?? null),
		requireNote: jest.fn(async (id: string) => {
			const n = notesMap[id];
			if (!n) throw new Error('Note not found');
			return n;
		}),
	};

	const driveFilesRepository = {
		findBy: jest.fn(async (where: any) => {
			const ids: string[] = where?.id?._value ?? [];
			return ids.map(id => fileMap.get(id)).filter((f): f is MiDriveFile => Boolean(f));
		}),
	};

	const updateFile = jest.fn(async (file: MiDriveFile, values: Partial<MiDriveFile>) => {
		callOrder.push(`updateFile:${file.id}:${String(values.isSensitive)}`);
		const current = fileMap.get(file.id);
		if (current && typeof values.isSensitive === 'boolean') {
			current.isSensitive = values.isSensitive;
		}
		return { ...file, ...values };
	});
	const driveService = { updateFile };

	const noteCreateService = {
		extractMentionedUsers: jest.fn(async () => opts.mentionedUsers ?? []),
	};

	const mastoConverters = {
		convertStatus: jest.fn(async (status: any) => status),
	};

	const api = new ApiStatusMastodon(
		mastoConverters as any,
		clientService as any,
		mastodonDataService as any,
		driveFilesRepository as any,
		driveService as any,
		noteCreateService as any,
	);

	const fastify = Fastify();
	api.register(fastify);
	await fastify.ready();

	return {
		fastify,
		fileMap,
		callOrder,
		postStatus,
		editStatus,
		updateFile,
		noteCreateService,
	};
}

describe('Phase 4B native Mastodon status patches', () => {
	test('POST /v1/statuses marks attached drive files sensitive before create, enforces write:drive, and rolls back on failure', async () => {
		const forbidden = await createTestHarness({
			token: { permission: ['write:notes'] } as unknown as MiAccessToken,
			files: [{ id: 'f1', userId: 'me-1', isSensitive: false } as MiDriveFile],
		});
		const forbiddenRes = await forbidden.fastify.inject({
			method: 'POST',
			url: '/v1/statuses',
			payload: { status: 'nsfw pic', sensitive: true, media_ids: ['f1'] },
		});
		expect(forbiddenRes.statusCode).toBe(403);
		expect(forbidden.postStatus).not.toHaveBeenCalled();
		await forbidden.fastify.close();

		const success = await createTestHarness({
			token: { permission: ['write:notes', 'write:drive'] } as unknown as MiAccessToken,
			files: [{ id: 'f1', userId: 'me-1', isSensitive: false } as MiDriveFile],
		});
		const okRes = await success.fastify.inject({
			method: 'POST',
			url: '/v1/statuses',
			payload: { status: 'nsfw pic', sensitive: true, media_ids: ['f1'] },
		});
		expect(okRes.statusCode).toBe(200);
		expect(success.callOrder).toEqual(['updateFile:f1:true', 'postStatus']);
		expect(success.fileMap.get('f1')?.isSensitive).toBe(true);
		await success.fastify.close();

		const failing = await createTestHarness({
			token: { permission: ['write:notes', 'write:drive'] } as unknown as MiAccessToken,
			files: [{ id: 'f2', userId: 'me-1', isSensitive: false } as MiDriveFile],
			postStatusImpl: async () => {
				throw new Error('upstream create failure');
			},
		});
		const failRes = await failing.fastify.inject({
			method: 'POST',
			url: '/v1/statuses',
			payload: { status: 'nsfw pic', sensitive: true, media_ids: ['f2'] },
		});
		expect(failRes.statusCode).toBe(500);
		expect(failing.callOrder).toEqual(['updateFile:f2:true', 'postStatus', 'updateFile:f2:false']);
		expect(failing.fileMap.get('f2')?.isSensitive).toBe(false);
		await failing.fastify.close();
	});

	test('PUT /v1/statuses/:id propagates sensitivity on omitted-sensitive media swap and skips drive calls on non-sensitive swap', async () => {
		const sensitiveSwap = await createTestHarness({
			files: [
				{ id: 'old-sens', userId: 'me-1', isSensitive: true } as MiDriveFile,
				{ id: 'new-file', userId: 'me-1', isSensitive: false } as MiDriveFile,
			],
			notes: {
				'n-sens': {
					id: 'n-sens',
					userId: 'me-1',
					text: 'hello',
					cw: null,
					visibility: 'public',
					visibleUserIds: [],
					fileIds: ['old-sens'],
					channel: null,
				},
			},
		});
		const swapRes = await sensitiveSwap.fastify.inject({
			method: 'PUT',
			url: '/v1/statuses/n-sens',
			payload: { media_ids: ['new-file'] },
		});
		expect(swapRes.statusCode).toBe(200);
		expect(sensitiveSwap.callOrder).toEqual(['updateFile:new-file:true', 'editStatus']);
		expect(sensitiveSwap.fileMap.get('new-file')?.isSensitive).toBe(true);
		await sensitiveSwap.fastify.close();

		const normalSwap = await createTestHarness({
			files: [
				{ id: 'old-clean', userId: 'me-1', isSensitive: false } as MiDriveFile,
				{ id: 'new-clean', userId: 'me-1', isSensitive: false } as MiDriveFile,
			],
			notes: {
				'n-clean': {
					id: 'n-clean',
					userId: 'me-1',
					text: 'clean post',
					cw: null,
					visibility: 'public',
					visibleUserIds: [],
					fileIds: ['old-clean'],
					channel: null,
				},
			},
		});
		const cleanRes = await normalSwap.fastify.inject({
			method: 'PUT',
			url: '/v1/statuses/n-clean',
			payload: { media_ids: ['new-clean'] },
		});
		expect(cleanRes.statusCode).toBe(200);
		expect(normalSwap.updateFile).not.toHaveBeenCalled();
		await normalSwap.fastify.close();
	});

	test('PUT /v1/statuses/:id inspects newly attached files on sensitive=false, enforces read:drive, and rolls back all on edit failure', async () => {
		const missingReadScope = await createTestHarness({
			token: { permission: ['write:notes', 'write:drive'] } as unknown as MiAccessToken,
			files: [
				{ id: 'f-existing', userId: 'me-1', isSensitive: true } as MiDriveFile,
				{ id: 'f-new', userId: 'me-1', isSensitive: true } as MiDriveFile,
			],
			notes: {
				'n-1': {
					id: 'n-1',
					userId: 'me-1',
					text: 'edit me',
					cw: ' ',
					visibility: 'public',
					visibleUserIds: [],
					fileIds: ['f-existing'],
					channel: null,
				},
			},
		});
		const scopeRes = await missingReadScope.fastify.inject({
			method: 'PUT',
			url: '/v1/statuses/n-1',
			payload: { sensitive: false, media_ids: ['f-existing', 'f-new'] },
		});
		expect(scopeRes.statusCode).toBe(403);
		expect(missingReadScope.updateFile).not.toHaveBeenCalled();
		await missingReadScope.fastify.close();

		const rollback = await createTestHarness({
			token: { permission: ['write:notes', 'write:drive', 'read:drive'] } as unknown as MiAccessToken,
			files: [
				{ id: 'f-existing', userId: 'me-1', isSensitive: true } as MiDriveFile,
				{ id: 'f-new', userId: 'me-1', isSensitive: true } as MiDriveFile,
			],
			notes: {
				'n-1': {
					id: 'n-1',
					userId: 'me-1',
					text: 'edit me',
					cw: ' ',
					visibility: 'public',
					visibleUserIds: [],
					fileIds: ['f-existing'],
					channel: null,
				},
			},
			editStatusImpl: async () => {
				throw new Error('validation failed');
			},
		});
		const failRes = await rollback.fastify.inject({
			method: 'PUT',
			url: '/v1/statuses/n-1',
			payload: { sensitive: false, media_ids: ['f-existing', 'f-new'] },
		});
		expect(failRes.statusCode).toBe(500);
		expect(rollback.fileMap.get('f-existing')?.isSensitive).toBe(true);
		expect(rollback.fileMap.get('f-new')?.isSensitive).toBe(true);
		expect(rollback.editStatus).toHaveBeenCalledWith('n-1', expect.objectContaining({
			spoiler_text: null,
			sensitive: false,
		}));
		await rollback.fastify.close();
	});

	test('PUT /v1/statuses/:id rejects sensitive=false with 422 when status belongs to a sensitive channel', async () => {
		const harness = await createTestHarness({
			files: [{ id: 'f-chan', userId: 'me-1', isSensitive: true } as MiDriveFile],
			notes: {
				'n-chan': {
					id: 'n-chan',
					userId: 'me-1',
					text: 'in nsfw channel',
					cw: null,
					visibility: 'public',
					visibleUserIds: [],
					fileIds: ['f-chan'],
					channel: { id: 'ch-1', isSensitive: true },
				},
			},
		});
		const res = await harness.fastify.inject({
			method: 'PUT',
			url: '/v1/statuses/n-chan',
			payload: { sensitive: false },
		});
		expect(res.statusCode).toBe(422);
		expect(harness.updateFile).not.toHaveBeenCalled();
		expect(harness.editStatus).not.toHaveBeenCalled();
		await harness.fastify.close();
	});

	test('POST /v1/statuses supports zero-recipient self-DMs and inherits direct visibility and recipients on DM replies', async () => {
		const selfDm = await createTestHarness({
			mentionedUsers: [],
		});
		const selfRes = await selfDm.fastify.inject({
			method: 'POST',
			url: '/v1/statuses',
			payload: { status: 'private note to self', visibility: 'direct' },
		});
		expect(selfRes.statusCode).toBe(200);
		expect(selfDm.postStatus).toHaveBeenCalledWith('private note to self', expect.objectContaining({
			visibility: 'direct',
			visible_user_ids: [],
		}));
		await selfDm.fastify.close();

		const replyDm = await createTestHarness({
			mentionedUsers: [{ id: 'carol', username: 'carol', host: null } as unknown as MiUser],
			notes: {
				'dm-parent': {
					id: 'dm-parent',
					userId: 'alice',
					visibility: 'specified',
					visibleUserIds: ['bob', 'me-1'],
				},
			},
		});
		const replyRes = await replyDm.fastify.inject({
			method: 'POST',
			url: '/v1/statuses',
			payload: { status: '@carol sounds good', in_reply_to_id: 'dm-parent' },
		});
		expect(replyRes.statusCode).toBe(200);
		expect(replyDm.postStatus).toHaveBeenCalledWith('@carol sounds good', expect.objectContaining({
			visibility: 'direct',
			visible_user_ids: ['carol', 'alice', 'bob'],
		}));
		await replyDm.fastify.close();
	});

	test('Misskey megalodon client omits bogus space cw when media_ids are attached and forwards visibleUserIds', async () => {
		const mastoClient = new Misskey('https://shweet.icu', 'tok');
		const postMock = jest.fn(async (_path: string, params: any) => ({
			data: {
				createdNote: {
					id: 'n-created',
					createdAt: new Date().toISOString(),
					userId: 'me-1',
					user: {
						id: 'me-1',
						name: 'Me',
						username: 'me',
						host: null,
						avatarUrl: 'https://shweet.icu/a.png',
						avatarBlurhash: null,
						emojis: {},
					},
					text: params.text ?? null,
					cw: params.cw ?? null,
					visibility: params.visibility ?? 'public',
					localOnly: false,
					renoteCount: 0,
					repliesCount: 0,
					reactions: {},
					reactionEmojis: {},
					emojis: {},
					fileIds: params.fileIds ?? [],
					files: [{
						id: 'f1',
						createdAt: new Date().toISOString(),
						name: 'pic.png',
						type: 'image/png',
						md5: '00',
						size: 100,
						isSensitive: true,
						blurhash: null,
						properties: { width: 10, height: 10 },
						url: 'https://shweet.icu/pic.png',
						thumbnailUrl: null,
						comment: null,
						folderId: null,
						folder: null,
						userId: 'me-1',
						user: null,
					}],
					replyId: null,
					renoteId: null,
				},
			},
			status: 200,
			statusText: 'OK',
			headers: {},
		}));
		(mastoClient as any).client.post = postMock;

		const res = await mastoClient.postStatus('media without cw', {
			sensitive: true,
			media_ids: ['f1'],
			visibility: 'direct',
			visible_user_ids: [],
		});

		expect(postMock).toHaveBeenCalledWith('/api/notes/create', expect.objectContaining({
			text: 'media without cw',
			fileIds: ['f1'],
			visibility: 'specified',
			visibleUserIds: [],
		}));
		const sentParams = postMock.mock.calls[0]?.[1];
		expect(sentParams.cw).toBeUndefined();
		expect(res.data.sensitive).toBe(true);
	});
});
