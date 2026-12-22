/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { createApp, defineComponent, h, KeepAlive, nextTick, ref } from 'vue';
import { afterEach, describe, expect, test, vi } from 'vitest';

vi.mock('@/utility/misskey-api.js', () => ({ misskeyApi: vi.fn() }));
vi.mock('@/instance.js', () => ({ instance: {} }));
vi.mock('@/i.js', () => ({ $i: null }));

import { createFoldTransitionHandlers } from '@/utility/fold-transition.js';
import { useScrollPositionKeeper } from '@/use/use-scroll-position-keeper.js';
import { containsMutedWord, getMutedWords } from '@/utility/check-word-mute.js';
import { deleteCachedNote, getCachedNote, getCachedUserDetailed, setCachedNote, setCachedUserDetailed } from '@/cache.js';
import MkImgWithBlurhash from '@/components/MkImgWithBlurhash.vue';
import { DI } from '@/di.js';

const mountedApps: Array<{ unmount: () => void; host: HTMLElement }> = [];

function mountApp(rootComponent: Parameters<typeof createApp>[0], configure?: (app: ReturnType<typeof createApp>) => void): HTMLElement {
	const host = window.document.createElement('div');
	window.document.body.appendChild(host);
	const app = createApp(rootComponent);
	configure?.(app);
	app.mount(host);
	mountedApps.push({ unmount: () => app.unmount(), host });
	return host;
}

afterEach(() => {
	while (mountedApps.length > 0) {
		const entry = mountedApps.pop()!;
		entry.unmount();
		entry.host.remove();
	}
	vi.restoreAllMocks();
	vi.useRealTimers();
});

describe('createFoldTransitionHandlers', () => {
	test('continues expand from mid-flight height instead of snapping to 0px and cleans up inline transition override', () => {
		const handlers = createFoldTransitionHandlers({ getMaxHeight: () => 240 });
		const el = window.document.createElement('div');
		let currentHeight = 180;
		vi.spyOn(el, 'getBoundingClientRect').mockImplementation(() => ({
			height: el.style.height === 'auto' ? 200 : currentHeight,
			width: 300,
			top: 0,
			left: 0,
			right: 300,
			bottom: currentHeight,
			x: 0,
			y: 0,
			toJSON: () => ({}),
		}));

		handlers.leave(el);
		expect(el.style.height).toBe('0px');

		currentHeight = 96;
		handlers.leaveCancelled(el);
		handlers.enter(el);
		expect(el.style.getPropertyValue('transition')).toBe('');
		expect(el.style.height).toBe('200px');

		handlers.afterEnter(el);
		expect(el.style.height).toBe('');
	});
});

describe('useScrollPositionKeeper', () => {
	test('cancels delayed 100ms scroll restore immediately when user wheels or touches after reactivation', async () => {
		vi.useFakeTimers();
		const active = ref(true);

		const Child = defineComponent({
			setup() {
				const containerRef = ref<HTMLElement | null>(null);
				useScrollPositionKeeper(containerRef);
				return () => h('div', { ref: containerRef, 'data-testid': 'scroller' }, [
					h('div', { style: 'height: 2000px' }),
				]);
			},
		});

		const Root = defineComponent({
			setup() {
				return () => h(KeepAlive, null, {
					default: () => (active.value ? h(Child, { key: 'c' }) : null),
				});
			},
		});

		const host = mountApp(Root);
		const scroller = host.querySelector('[data-testid="scroller"]') as HTMLElement;
		scroller.scrollTop = 420;
		scroller.dispatchEvent(new Event('scroll'));

		active.value = false;
		await nextTick();

		active.value = true;
		await nextTick();
		expect(scroller.scrollTop).toBe(420);

		scroller.dispatchEvent(new WheelEvent('wheel'));
		scroller.scrollTop = 120;
		scroller.dispatchEvent(new Event('scroll'));

		vi.advanceTimersByTime(150);
		expect(scroller.scrollTop).toBe(120);
	});
});

describe('check-word-mute caching (#17875)', () => {
	test('reuses compiled global regexes safely across consecutive notes without stale lastIndex', () => {
		const mutes: (string | string[])[] = ['/spoiler/i', ['secret', 'key']];
		expect(containsMutedWord(mutes, ['first SPOILER post'])).toBe(true);
		expect(containsMutedWord(mutes, ['second spoiler post'])).toBe(true);
		expect(getMutedWords(mutes, ['a secret and key combo'])).toEqual(['secret key']);
		expect(containsMutedWord(mutes, ['clean post'])).toBe(false);
	});
});

describe('entity SWR caches', () => {
	test('caches notes by id and users by case-insensitive acct', () => {
		setCachedNote({ id: 'note-swr-1', text: 'cached' } as never);
		expect(getCachedNote('note-swr-1')?.id).toBe('note-swr-1');
		deleteCachedNote('note-swr-1');
		expect(getCachedNote('note-swr-1')).toBeNull();

		setCachedUserDetailed({ id: 'u-1', username: 'Alice', host: 'Example.ORG' } as never);
		expect(getCachedUserDetailed('alice', 'example.org')?.id).toBe('u-1');
	});
});

describe('MkImgWithBlurhash offscreen gating and native @load reveal', () => {
	test('withholds image src while DI.timelinePanelVisible is false and reveals on @load even if decode() hangs', async () => {
		const panelVisible = ref(false);
		vi.spyOn(HTMLImageElement.prototype, 'decode').mockImplementation(() => new Promise(() => {}));

		const testDataUri = 'data:image/gif;base64,R0lGODlhAQABAAAAACw=';
		const host = mountApp(
			defineComponent({
				setup() {
					return () => h(MkImgWithBlurhash, {
						src: testDataUri,
						onlyAvgColor: true,
					});
				},
			}),
			(app) => {
				app.provide(DI.timelinePanelVisible, panelVisible);
			},
		);

		const img = host.querySelector('img')!;
		expect(img.getAttribute('src')).toBeNull();

		panelVisible.value = true;
		await nextTick();
		expect(img.getAttribute('src')).toBe(testDataUri);

		img.dispatchEvent(new Event('load'));
		await nextTick();
		expect(img.style.opacity).not.toBe('0');
	});
});
