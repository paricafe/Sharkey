/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { describe, expect, test, jest } from '@jest/globals';
import { sanitizeInstanceString, sanitizeInstanceUrl } from '@/core/FetchInstanceMetadataService.js';
import { sanitizeCodePointBound, sanitizeRemoteTags } from '@/core/activitypub/models/ApPersonService.js';
import { ChatService } from '@/core/ChatService.js';

describe('Remote metadata and actor code-point bounds', () => {
	test('truncates instance metadata strings by Unicode code points and drops invalid values', () => {
		expect([...sanitizeInstanceString('x'.repeat(300), 256)!].length).toBe(256);
		expect([...sanitizeInstanceString('👨‍👩‍👧‍👦'.repeat(40), 64)!].length).toBe(64);
		expect(sanitizeInstanceString('   ', 64)).toBeNull();
		expect(sanitizeInstanceString(12345, 64)).toBeNull();
	});

	test('drops data URIs and overlong URLs instead of saving broken truncated links', () => {
		expect(sanitizeInstanceUrl('https://robot.villas/favicon.ico')).toBe('https://robot.villas/favicon.ico');
		expect(sanitizeInstanceUrl('data:image/svg+xml;base64,PHN2Zz4=')).toBeNull();
		expect(sanitizeInstanceUrl(`https://robot.villas/${'a'.repeat(260)}.png`)).toBeNull();
		expect(sanitizeInstanceUrl('javascript:alert(1)')).toBeNull();
	});

	test('caps remote actor ZWJ emoji names, locations, and hashtags to PostgreSQL code-point limits', () => {
		const zwjHeavyName = '👨‍👩‍👧‍👦'.repeat(40);
		const bounded = sanitizeCodePointBound(zwjHeavyName, 128);
		expect(bounded).not.toBeNull();
		expect([...bounded!].length).toBeLessThanOrEqual(128);
		expect([...sanitizeCodePointBound('A'.repeat(200), 128)!].length).toBe(128);
		expect(sanitizeCodePointBound({ street: 'obj' }, 128)).toBeNull();

		const tags = sanitizeRemoteTags([
			{ type: 'Hashtag', name: `#${'x'.repeat(200)}` } as never,
			{ type: 'Hashtag', name: '#ok' } as never,
		]);
		expect(tags).toHaveLength(2);
		expect([...tags[0]].length).toBe(128);
		expect(tags[1]).toBe('ok');
	});
});

describe('ChatService.createRoomInvitation block check', () => {
	test('rejects room invitation when either user blocks the other', async () => {
		const checkBlocked = jest.fn<(blockerId: string, blockeeId: string) => Promise<boolean>>();
		const insertOne = jest.fn();
		const service = new ChatService(
			{} as never,
			{} as never,
			{} as never,
			{} as never,
			{} as never,
			{ findOneByOrFail: jest.fn(async () => ({ id: 'room-1', ownerId: 'alice' })) } as never,
			{ findOneBy: jest.fn(async () => null), insertOne } as never,
			{ findOneBy: jest.fn(async () => null), countBy: jest.fn(async () => 1) } as never,
			{} as never,
			{} as never,
			{} as never,
			{ gen: () => 'inv-1' } as never,
			{} as never,
			{} as never,
			{} as never,
			{} as never,
			{ createNotification: jest.fn() } as never,
			{ checkBlocked } as never,
			{} as never,
			{} as never,
			{} as never,
			{} as never,
			{} as never,
			{} as never,
			{} as never,
		);

		checkBlocked.mockImplementation(async (blocker, blockee) => blocker === 'bob' && blockee === 'alice');
		await expect(service.createRoomInvitation('alice', 'room-1', 'bob')).rejects.toThrow('blocked');

		checkBlocked.mockImplementation(async (blocker, blockee) => blocker === 'alice' && blockee === 'bob');
		await expect(service.createRoomInvitation('alice', 'room-1', 'bob')).rejects.toThrow('blocking');
		expect(insertOne).not.toHaveBeenCalled();
	});
});
