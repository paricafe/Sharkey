/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';
import type * as Misskey from 'misskey-js';

const mockIdbStore = new Map<string, unknown>();
let mockActiveAccount: ({ id: string; token: string; username: string; name: string | null } & Record<string, unknown>) | null = null;

vi.mock('@@/js/config.js', () => ({
	host: 'shweet.icu',
}));

vi.mock('@@/js/stored-accounts.js', () => ({
	readStoredAccounts: vi.fn(async () => [
		{ id: 'acc-a', token: 'token-a', host: 'shweet.icu', username: 'alice' },
		{ id: 'acc-b', token: 'token-b', host: 'shweet.icu', username: 'bob' },
	]),
}));

vi.mock('@/runtime/idb.js', () => ({
	idbGet: vi.fn(async (key: string) => mockIdbStore.get(key)),
	idbSet: vi.fn(async (key: string, val: unknown) => {
		mockIdbStore.set(key, val);
	}),
}));

vi.mock('@/runtime/session.js', () => ({
	getAccount: () => mockActiveAccount,
}));

import {
	enrichChannelMuteStateIfNeeded,
	handleInterceptedCompatEndpoint,
	isInterceptedCompatEndpoint,
	LOCAL_NOTE_DRAFT_LIMIT,
} from '../src/runtime/local-drafts-adapter.js';

describe('local-drafts-adapter (Sharkey IDB drafts + native notes/schedule bridge)', () => {
	beforeEach(() => {
		mockIdbStore.clear();
		mockActiveAccount = {
			id: 'acc-a',
			token: 'token-a',
			username: 'alice',
			name: 'Alice',
		};
	});

	it('identifies intercepted compatibility endpoints', () => {
		expect(isInterceptedCompatEndpoint('notes/drafts/create')).toBe(true);
		expect(isInterceptedCompatEndpoint('notes/drafts/list')).toBe(true);
		expect(isInterceptedCompatEndpoint('channels/mute/create')).toBe(true);
		expect(isInterceptedCompatEndpoint('notes/create')).toBe(false);
	});

	it('isolates unscheduled local drafts per account in IndexedDB', async () => {
		const backend = vi.fn(async (ep: string) => {
			if (ep === 'notes/schedule/list') return [];
			return {};
		});

		const createdA = await handleInterceptedCompatEndpoint<Misskey.entities.NotesDraftsCreateResponse>(
			'notes/drafts/create',
			{
				text: 'Secret draft for Alice',
				visibility: 'followers',
				localOnly: true,
				isActuallyScheduled: false,
			},
			backend as never,
		);
		expect(createdA.createdDraft.id).toMatch(/^ld_/);
		expect(createdA.createdDraft.text).toBe('Secret draft for Alice');
		expect(createdA.createdDraft.visibility).toBe('followers');
		expect(createdA.createdDraft.localOnly).toBe(true);

		const countA = await handleInterceptedCompatEndpoint<number>('notes/drafts/count', {}, backend as never);
		expect(countA).toBe(1);

		// Switch active account to Bob: Alice's drafts must not be visible
		mockActiveAccount = {
			id: 'acc-b',
			token: 'token-b',
			username: 'bob',
			name: 'Bob',
		};
		const listB = await handleInterceptedCompatEndpoint<Misskey.entities.NoteDraft[]>(
			'notes/drafts/list',
			{ scheduled: false },
			backend as never,
		);
		expect(listB).toHaveLength(0);

		// Explicit tokenOverride for Alice still accesses Alice's isolated bucket
		const listAOverride = await handleInterceptedCompatEndpoint<Misskey.entities.NoteDraft[]>(
			'notes/drafts/list',
			{ scheduled: false },
			backend as never,
			'token-a',
		);
		expect(listAOverride).toHaveLength(1);
		expect(listAOverride[0]?.text).toBe('Secret draft for Alice');

		// Update and delete Alice's draft
		const updatedA = await handleInterceptedCompatEndpoint<Misskey.entities.NotesDraftsUpdateResponse>(
			'notes/drafts/update',
			{
				draftId: createdA.createdDraft.id,
				text: 'Edited Alice draft',
			},
			backend as never,
			'token-a',
		);
		expect(updatedA.updatedDraft.text).toBe('Edited Alice draft');

		await handleInterceptedCompatEndpoint('notes/drafts/delete', { draftId: createdA.createdDraft.id }, backend as never, 'token-a');
		const afterDelete = await handleInterceptedCompatEndpoint<Misskey.entities.NoteDraft[]>(
			'notes/drafts/list',
			{ scheduled: false },
			backend as never,
			'token-a',
		);
		expect(afterDelete).toHaveLength(0);
	});

	it('bridges scheduled drafts to Sharkey notes/schedule/* and converts cancelled schedules back to local drafts', async () => {
		const futureMs = Date.now() + 3600_000;
		let serverSchedules = [
			{
				id: 'sk-sched-1',
				userId: 'acc-a',
				scheduledAt: new Date(futureMs).toISOString(),
				note: {
					text: 'Scheduled hello #sharkey',
					cw: 'spoiler' as string | null,
					visibility: 'home',
					localOnly: true,
					channel: 'ch-1',
					fileIds: [] as string[],
				},
			},
		];

		const backend = vi.fn(async (ep: string, params?: Record<string, unknown>) => {
			if (ep === 'notes/schedule/create') {
				serverSchedules = [
					{
						id: 'sk-sched-2',
						userId: 'acc-a',
						scheduledAt: new Date((params?.scheduleNote as { scheduledAt: number }).scheduledAt).toISOString(),
						note: {
							text: String(params?.text ?? ''),
							cw: (params?.cw as string | null) ?? null,
							visibility: String(params?.visibility ?? 'public'),
							localOnly: Boolean(params?.localOnly),
							channel: (params?.channelId as string | undefined) ?? '',
							fileIds: [],
						},
					},
					...serverSchedules,
				];
				return undefined;
			}
			if (ep === 'notes/schedule/list') {
				return serverSchedules;
			}
			if (ep === 'notes/schedule/delete') {
				serverSchedules = serverSchedules.filter((item) => item.id !== params?.noteId);
				return undefined;
			}
			if (ep === 'channels/show') {
				return { id: params?.channelId, name: 'Quiet Channel' };
			}
			return {};
		});

		// Promote an existing local draft into a real Sharkey scheduled post
		const local = await handleInterceptedCompatEndpoint<Misskey.entities.NotesDraftsCreateResponse>(
			'notes/drafts/create',
			{ text: 'Promote me', isActuallyScheduled: false },
			backend as never,
		);

		const promoted = await handleInterceptedCompatEndpoint<Misskey.entities.NotesDraftsUpdateResponse>(
			'notes/drafts/update',
			{
				draftId: local.createdDraft.id,
				text: 'Promote me',
				hashtag: 'tag1 #tag2',
				visibility: 'home',
				localOnly: true,
				channelId: 'ch-1',
				scheduledAt: futureMs,
				isActuallyScheduled: true,
			},
			backend as never,
		);

		expect(backend).toHaveBeenCalledWith(
			'notes/schedule/create',
			expect.objectContaining({
				text: 'Promote me #tag1 #tag2',
				visibility: 'home',
				localOnly: true,
				channelId: 'ch-1',
				scheduleNote: { scheduledAt: futureMs },
			}),
			undefined,
			undefined,
		);
		expect(promoted.updatedDraft.id).toBe('sched:sk-sched-2');
		expect(promoted.updatedDraft.localOnly).toBe(true);
		expect(promoted.updatedDraft.channelId).toBe('ch-1');
		expect(promoted.updatedDraft.channel).toMatchObject({ id: 'ch-1', name: 'Quiet Channel' });

		// Old local draft was cleaned up upon promotion
		const remainingLocal = await handleInterceptedCompatEndpoint<Misskey.entities.NoteDraft[]>(
			'notes/drafts/list',
			{ scheduled: false },
			backend as never,
		);
		expect(remainingLocal).toHaveLength(0);

		// Listing scheduled drafts maps Sharkey schedule rows with sched: prefix, localOnly and channel
		const scheduledList = await handleInterceptedCompatEndpoint<Misskey.entities.NoteDraft[]>(
			'notes/drafts/list',
			{ scheduled: true },
			backend as never,
		);
		expect(scheduledList).toHaveLength(2);
		expect(scheduledList[1]?.id).toBe('sched:sk-sched-1');
		expect(scheduledList[1]?.isActuallyScheduled).toBe(true);
		expect(scheduledList[1]?.localOnly).toBe(true);
		expect(scheduledList[1]?.channelId).toBe('ch-1');

		// Cancelling schedule persists local draft BEFORE deleting server schedule and preserves localOnly + channelId
		const cancelled = await handleInterceptedCompatEndpoint<Misskey.entities.NotesDraftsUpdateResponse>(
			'notes/drafts/update',
			{
				draftId: 'sched:sk-sched-1',
				isActuallyScheduled: false,
				scheduledAt: null,
			},
			backend as never,
		);
		expect(backend).toHaveBeenCalledWith('notes/schedule/delete', { noteId: 'sk-sched-1' }, undefined, undefined);
		expect(cancelled.updatedDraft.id).toMatch(/^ld_/);
		expect(cancelled.updatedDraft.isActuallyScheduled).toBe(false);
		expect(cancelled.updatedDraft.text).toBe('Scheduled hello #sharkey');
		expect(cancelled.updatedDraft.localOnly).toBe(true);
		expect(cancelled.updatedDraft.channelId).toBe('ch-1');
		expect(cancelled.updatedDraft.channel).toMatchObject({ id: 'ch-1', name: 'Quiet Channel' });
	});

	it('never deletes server schedule if list lookup fails and enforces 200-draft capacity limit', async () => {
		const deleteCalls: string[] = [];
		const failingListBackend = vi.fn(async (ep: string, params?: Record<string, unknown>) => {
			if (ep === 'notes/schedule/list') {
				throw new Error('Network error');
			}
			if (ep === 'notes/schedule/delete') {
				deleteCalls.push(String(params?.noteId));
			}
			return {};
		});

		await expect(
			handleInterceptedCompatEndpoint(
				'notes/drafts/update',
				{ draftId: 'sched:must-not-lose', isActuallyScheduled: false, scheduledAt: null },
				failingListBackend as never,
			),
		).rejects.toThrow('Network error');
		expect(deleteCalls).toHaveLength(0);

		// If server deleted the schedule row before throwing (ambiguous delete failure), keep the local draft copy
		let ambiguousSchedules = [{
			id: 'sk-ambiguous',
			userId: 'acc-a',
			scheduledAt: new Date(Date.now() + 3600_000).toISOString(),
			note: { text: 'Survive dropped delete response', visibility: 'public', localOnly: false, fileIds: [] as string[] },
		}];
		const ambiguousDeleteBackend = vi.fn(async (ep: string) => {
			if (ep === 'notes/schedule/list') return ambiguousSchedules;
			if (ep === 'notes/schedule/delete') {
				ambiguousSchedules = [];
				throw new Error('Socket hang up after DB delete');
			}
			return {};
		});
		await expect(
			handleInterceptedCompatEndpoint(
				'notes/drafts/update',
				{ draftId: 'sched:sk-ambiguous', isActuallyScheduled: false, scheduledAt: null },
				ambiguousDeleteBackend as never,
			),
		).rejects.toThrow('Socket hang up after DB delete');
		const survivingDrafts = await handleInterceptedCompatEndpoint<Misskey.entities.NoteDraft[]>(
			'notes/drafts/list',
			{ scheduled: false },
			ambiguousDeleteBackend as never,
		);
		expect(survivingDrafts).toHaveLength(1);
		expect(survivingDrafts[0]?.text).toBe('Survive dropped delete response');
		await handleInterceptedCompatEndpoint('notes/drafts/delete', { draftId: survivingDrafts[0]!.id }, ambiguousDeleteBackend as never);

		const okBackend = vi.fn(async () => []);
		for (let i = 0; i < LOCAL_NOTE_DRAFT_LIMIT; i++) {
			await handleInterceptedCompatEndpoint(
				'notes/drafts/create',
				{ text: `Draft #${i + 1}`, isActuallyScheduled: false },
				okBackend as never,
			);
		}
		await expect(
			handleInterceptedCompatEndpoint(
				'notes/drafts/create',
				{ text: 'Overflow draft', isActuallyScheduled: false },
				okBackend as never,
			),
		).rejects.toThrow(/Note draft limit/);

		const allDrafts = await handleInterceptedCompatEndpoint<Misskey.entities.NoteDraft[]>(
			'notes/drafts/list',
			{ scheduled: false, limit: LOCAL_NOTE_DRAFT_LIMIT + 5 },
			okBackend as never,
		);
		expect(allDrafts).toHaveLength(LOCAL_NOTE_DRAFT_LIMIT);
		expect(allDrafts[LOCAL_NOTE_DRAFT_LIMIT - 1]?.text).toBe('Draft #1');
	});

	it('stores client-side channel mutes per account and enriches channels/* responses', async () => {
		const backend = vi.fn(async () => ({}));

		await handleInterceptedCompatEndpoint(
			'channels/mute/create',
			{ channelId: 'ch-1', expiresAt: Date.now() + 60_000 },
			backend as never,
		);
		await handleInterceptedCompatEndpoint(
			'channels/mute/create',
			{ channelId: 'ch-expired', expiresAt: Date.now() - 1_000 },
			backend as never,
		);

		const singleChannel: Record<string, unknown> = { id: 'ch-1', name: 'General' };
		await enrichChannelMuteStateIfNeeded('channels/show', singleChannel);
		expect(singleChannel.isMuting).toBe(true);

		const listPayload = [
			{ id: 'ch-1', name: 'General' },
			{ id: 'ch-expired', name: 'Old' },
			{ id: 'ch-2', name: 'Unmuted' },
		] as Array<Record<string, unknown>>;
		await enrichChannelMuteStateIfNeeded('channels/followed', listPayload);
		expect(listPayload[0]?.isMuting).toBe(true);
		expect(listPayload[1]?.isMuting).toBe(false);
		expect(listPayload[2]?.isMuting).toBe(false);

		await handleInterceptedCompatEndpoint('channels/mute/delete', { channelId: 'ch-1' }, backend as never);
		const afterUnmute: Record<string, unknown> = { id: 'ch-1', name: 'General' };
		await enrichChannelMuteStateIfNeeded('channels/show', afterUnmute);
		expect(afterUnmute.isMuting).toBe(false);
	});
});
