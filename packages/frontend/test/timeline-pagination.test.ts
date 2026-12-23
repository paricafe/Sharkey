/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { createApp, defineComponent, h, nextTick, provide, ref } from 'vue';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

const { misskeyApiMock, useChannelMock, channelDisconnectMock } = vi.hoisted(() => {
	const disconnect = vi.fn();
	const useChannel = vi.fn(() => {
		const conn = {
			on: vi.fn(() => conn),
			off: vi.fn(() => conn),
			send: vi.fn(),
			dispose: disconnect,
		};
		return conn;
	});
	return {
		misskeyApiMock: vi.fn<(_ep: string, _params: Record<string, unknown>, _tok?: unknown, _sig?: AbortSignal) => Promise<unknown[]>>(async () => []),
		useChannelMock: useChannel,
		channelDisconnectMock: disconnect,
	};
});

vi.mock('@/utility/misskey-api.js', () => ({
	misskeyApi: misskeyApiMock,
}));

vi.mock('@/stream.js', () => ({
	useStream: () => ({
		useChannel: useChannelMock,
		on: vi.fn(),
		off: vi.fn(),
		send: vi.fn(),
	}),
}));

import { preferState } from './init.js';
import type { Paging } from '@/components/MkPagination.vue';
import MkPagination from '@/components/MkPagination.vue';
import MkTimeline from '@/components/MkTimeline.vue';
import appearDirective from '@/directives/appear.js';
import { DI } from '@/di.js';

type PaginationExposed = {
	more: boolean;
	prepend: (item: { id: string; createdAt: string }) => void;
	append: (item: { id: string; createdAt: string }) => void;
	reload: () => Promise<void>;
};

type Deferred<T> = {
	promise: Promise<T>;
	resolve: (val: T) => void;
	reject: (err?: unknown) => void;
};

function createDeferred<T>(): Deferred<T> {
	let resolve!: (val: T) => void;
	let reject!: (err?: unknown) => void;
	const promise = new Promise<T>((res, rej) => {
		resolve = res;
		reject = rej;
	});
	return { promise, resolve, reject };
}

async function flushPromises(): Promise<void> {
	await Promise.resolve();
	await Promise.resolve();
	await nextTick();
}

const mountedApps: Array<{ unmount: () => void; host: HTMLElement }> = [];

function mountApp(rootComponent: Parameters<typeof createApp>[0]): HTMLElement {
	const host = window.document.createElement('div');
	window.document.body.appendChild(host);
	const app = createApp(rootComponent);
	app.directive('appear', appearDirective);
	app.directive('tooltip', {});
	app.directive('ripple', {});
	app.directive('click-anime', {});
	app.directive('hotkey', {});
	app.directive('user-preview', {});
	app.directive('adaptive-border', {});
	app.component('I18n', defineComponent({
		props: ['src', 'tag'],
		render() {
			return h('span');
		},
	}));
	app.component('MkTime', defineComponent({
		props: ['time', 'mode'],
		render() {
			return h('time');
		},
	}));
	app.component('Mfm', defineComponent({
		props: ['text', 'parsedNodes', 'author', 'nyaize', 'emojiUrls', 'enableEmojiMenu', 'enableEmojiMenuReaction', 'isAnim', 'isBlock', 'plain', 'nowrap'],
		render() {
			return h('span', {}, this.text);
		},
	}));
	app.component('MkAvatar', defineComponent({
		props: ['user', 'link', 'preview'],
		render() {
			return h('span');
		},
	}));
	app.component('MkUserName', defineComponent({
		props: ['user'],
		render() {
			return h('span');
		},
	}));
	app.component('MkAcct', defineComponent({
		props: ['user'],
		render() {
			return h('span');
		},
	}));
	app.component('MkLoading', defineComponent({
		props: {
			em: { type: Boolean, default: false },
			colored: { type: Boolean, default: true },
		},
		render() {
			return h('div', { 'data-test-loading': this.em ? 'inline' : 'true' });
		},
	}));
	app.component('MkError', defineComponent({
		emits: ['retry'],
		render() {
			return h('div', { 'data-test-error': 'true' });
		},
	}));
	app.component('MkResult', defineComponent({
		render() {
			return h('div', { 'data-test-empty': 'true' });
		},
	}));
	app.component('MkAd', defineComponent({
		render() {
			return null;
		},
	}));
	app.component('MkA', defineComponent({
		props: ['to', 'behavior'],
		render() {
			return h('a', {}, this.$slots.default?.());
		},
	}));
	app.mount(host);
	mountedApps.push({ unmount: () => app.unmount(), host });
	return host;
}

describe('MkPagination and MkTimeline stability regressions', () => {
	beforeEach(() => {
		preferState.enableInfiniteScroll = false;
		preferState.animation = false;
		preferState.enablePullToRefresh = false;
		preferState.disableStreamingTimeline = false;
		preferState.showGapBetweenNotesInTimeline = false;
		misskeyApiMock.mockReset();
		misskeyApiMock.mockImplementation(async () => []);
		useChannelMock.mockClear();
		channelDisconnectMock.mockClear();
	});

	afterEach(() => {
		while (mountedApps.length > 0) {
			const entry = mountedApps.pop()!;
			entry.unmount();
			entry.host.remove();
		}
	});

	test('does not re-run init when params object reference changes with equal values, and re-runs when value changes', async () => {
		misskeyApiMock.mockResolvedValue([{ id: 'n020', createdAt: '2026-12-23T00:00:00Z' }]);

		const paramsRef = ref<Record<string, unknown>>({ userId: 'u1', withRenotes: true, withFiles: undefined });

		mountApp(defineComponent({
			setup() {
				return () => h(MkPagination as never, {
					pagination: {
						endpoint: 'users/notes',
						limit: 20,
						params: paramsRef.value,
					} satisfies Paging,
				}, {
					default: ({ items }: { items: Array<{ id: string }> }) => h(
						'div',
						{ 'data-items': items.map(i => i.id).join(',') },
					),
				});
			},
		}));

		await flushPromises();
		expect(misskeyApiMock).toHaveBeenCalledTimes(1);

		paramsRef.value = { userId: 'u1', withRenotes: true };
		await flushPromises();
		expect(misskeyApiMock).toHaveBeenCalledTimes(1);

		paramsRef.value = { userId: 'u2', withRenotes: true };
		await flushPromises();
		expect(misskeyApiMock).toHaveBeenCalledTimes(2);
	});

	test('buffers WebSocket prepend during in-flight init without prematurely clearing fetching or losing more state', async () => {
		const initDef = createDeferred<Array<{ id: string; createdAt: string }>>();
		misskeyApiMock.mockReturnValueOnce(initDef.promise);

		const paginationRef = ref<PaginationExposed | null>(null);

		const host = mountApp(defineComponent({
			setup() {
				return () => h(MkPagination as never, {
					ref: paginationRef,
					pagination: {
						endpoint: 'notes/timeline',
						limit: 20,
						params: { withRenotes: true },
					} satisfies Paging,
				}, {
					default: ({ items }: { items: Array<{ id: string }> }) => h(
						'div',
						{ 'data-rendered-ids': items.map(i => i.id).join(',') },
					),
				});
			},
		}));

		await nextTick();
		expect(host.querySelector('[data-test-loading="true"]')).not.toBeNull();

		paginationRef.value!.prepend({ id: 'n099', createdAt: '2026-12-23T00:02:00Z' });
		paginationRef.value!.prepend({ id: 'n050', createdAt: '2026-12-23T00:01:00Z' });
		await nextTick();

		expect(host.querySelector('[data-test-loading="true"]')).not.toBeNull();
		expect(host.querySelector('[data-rendered-ids]')).toBeNull();

		initDef.resolve([
			{ id: 'n050', createdAt: '2026-12-23T00:01:00Z' },
			{ id: 'n040', createdAt: '2026-12-23T00:00:30Z' },
		]);
		await flushPromises();

		expect(host.querySelector('[data-test-loading="true"]:not(.v-leave-from)')).toBeNull();
		expect(host.querySelector('[data-rendered-ids]')?.getAttribute('data-rendered-ids')).toBe('n099,n050,n040');
		expect(paginationRef.value!.more).toBe(true);
	});

	test('aborts and ignores stale fetchMore from an older generation when reload runs, and uses true minimum untilId', async () => {
		const page1Initial = [
			{ id: 'n030', createdAt: '2026-12-23T00:03:00Z' },
			{ id: 'n020', createdAt: '2026-12-23T00:02:00Z' },
		];
		const page2Stale = createDeferred<Array<{ id: string; createdAt: string }>>();
		const page1Reloaded = createDeferred<Array<{ id: string; createdAt: string }>>();

		const capturedSignals: Array<AbortSignal | undefined> = [];
		const capturedParams: Array<Record<string, unknown>> = [];

		misskeyApiMock
			.mockImplementationOnce((_ep: string, params: Record<string, unknown>, _tok?: unknown, sig?: AbortSignal) => {
				capturedParams.push(params);
				capturedSignals.push(sig);
				return Promise.resolve(page1Initial);
			})
			.mockImplementationOnce((_ep: string, params: Record<string, unknown>, _tok?: unknown, sig?: AbortSignal) => {
				capturedParams.push(params);
				capturedSignals.push(sig);
				return page2Stale.promise;
			})
			.mockImplementationOnce((_ep: string, params: Record<string, unknown>, _tok?: unknown, sig?: AbortSignal) => {
				capturedParams.push(params);
				capturedSignals.push(sig);
				return page1Reloaded.promise;
			});

		const paginationRef = ref<PaginationExposed | null>(null);

		const host = mountApp(defineComponent({
			setup() {
				return () => h(MkPagination as never, {
					ref: paginationRef,
					pagination: {
						endpoint: 'notes/local-timeline',
						limit: 20,
						params: {},
					} satisfies Paging,
				}, {
					default: ({ items }: { items: Array<{ id: string }> }) => h(
						'div',
						{ 'data-rendered-ids': items.map(i => i.id).join(',') },
					),
				});
			},
		}));

		await flushPromises();
		paginationRef.value!.append({ id: 'n025', createdAt: '2026-12-23T00:02:30Z' });
		await nextTick();

		const moreBtn = host.querySelector('button') as HTMLButtonElement;
		expect(moreBtn).not.toBeNull();
		moreBtn.click();
		await nextTick();

		expect(capturedParams[1]).toMatchObject({ untilId: 'n020', limit: 30 });
		const staleFetchMoreSignal = capturedSignals[1];
		expect(staleFetchMoreSignal?.aborted).toBe(false);

		const reloadPromise = paginationRef.value!.reload();
		expect(staleFetchMoreSignal?.aborted).toBe(true);

		page2Stale.resolve([
			{ id: 'n019', createdAt: '2026-12-23T00:01:50Z' },
			{ id: 'n010', createdAt: '2026-12-23T00:01:00Z' },
		]);
		await flushPromises();

		page1Reloaded.resolve([
			{ id: 'n040', createdAt: '2026-12-23T00:04:00Z' },
			{ id: 'n035', createdAt: '2026-12-23T00:03:30Z' },
		]);
		await reloadPromise;
		await flushPromises();

		expect(host.querySelector('[data-rendered-ids]')?.getAttribute('data-rendered-ids')).toBe('n040,n035');
	});

	test('defers offscreen pre-mounted MkTimeline stream and HTTP init until timelinePanelVisible becomes true with limit 20, and mounts note DOM synchronously on first page', async () => {
		const sampleNote = {
			id: 'n100',
			createdAt: '2026-12-23T01:00:00.000Z',
			userId: 'author-1',
			user: {
				id: 'author-1',
				name: 'Alice',
				username: 'alice',
				host: null,
				avatarUrl: 'https://example.com/a.png',
				avatarBlurhash: null,
				avatarDecorations: [],
				isBot: false,
				isCat: false,
				emojis: {},
				onlineStatus: 'online',
				badgeRoles: [],
			},
			text: 'First page note',
			cw: null,
			visibility: 'public',
			localOnly: false,
			reactionAcceptance: null,
			renoteCount: 0,
			repliesCount: 0,
			reactions: {},
			reactionEmojis: {},
			fileIds: [],
			files: [],
			replyId: null,
			renoteId: null,
		};
		misskeyApiMock.mockResolvedValue([sampleNote as never]);
		const panelVisible = ref(false);

		const host = mountApp(defineComponent({
			setup() {
				provide(DI.timelinePanelVisible, panelVisible);
				return () => h(MkTimeline, {
					src: 'local',
				});
			},
		}));

		await flushPromises();
		expect(misskeyApiMock).not.toHaveBeenCalled();
		expect(useChannelMock).not.toHaveBeenCalled();

		panelVisible.value = true;
		await flushPromises();

		expect(useChannelMock).toHaveBeenCalledTimes(1);
		expect(misskeyApiMock).toHaveBeenCalledTimes(1);
		expect(misskeyApiMock.mock.calls[0]?.[0]).toBe('notes/local-timeline');
		expect(misskeyApiMock.mock.calls[0]?.[1]).toMatchObject({ limit: 20, allowPartial: true });
		const firstRow = host.querySelector<HTMLElement>('[data-virtual-item="n100"]');
		expect(firstRow).not.toBeNull();
		expect((firstRow?.firstElementChild?.childElementCount ?? 0)).toBeGreaterThan(0);
	});
});
