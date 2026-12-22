/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { createApp, defineComponent, h, inject, nextTick, provide, ref } from 'vue';
import { afterEach, describe, expect, test, vi } from 'vitest';

vi.mock('@/utility/misskey-api.js', () => ({ misskeyApi: vi.fn() }));
vi.mock('@/instance.js', () => ({ instance: {} }));
vi.mock('@/i.js', () => ({ $i: null }));

import MkTimelineSwiper from '@/components/MkTimelineSwiper.vue';
import MkPageHeaderTabs from '@/components/global/MkPageHeader.tabs.vue';
import type { Tab } from '@/components/global/MkPageHeader.tabs.vue';
import { DI } from '@/di.js';
import type { TimelineSwipeHint } from '@/di.js';

const mountedApps: Array<{ unmount: () => void; host: HTMLElement }> = [];

function mountApp(rootComponent: Parameters<typeof createApp>[0], configure?: (app: ReturnType<typeof createApp>) => void): HTMLElement {
	const host = window.document.createElement('div');
	window.document.body.appendChild(host);
	const app = createApp(rootComponent);
	app.directive('tooltip', {});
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
});

describe('MkTimelineSwiper', () => {
	test('caps visited slide retention to maxCachedSlides (6) and gates DI.timelinePanelVisible + inert on offscreen slides', async () => {
		const tabs = Array.from({ length: 8 }, (_, idx) => ({ key: `t${idx}` }));
		const activeTab = ref('t0');
		const visibleMap = new Map<string, boolean>();
		const mountedSet = new Set<string>();

		const Probe = defineComponent({
			props: {
				tabKey: { type: String, required: true },
			},
			setup(probeProps) {
				const panelVisible = inject(DI.timelinePanelVisible, null);
				mountedSet.add(probeProps.tabKey);
				return () => {
					const vis = panelVisible ? panelVisible.value : true;
					visibleMap.set(probeProps.tabKey, vis);
					return h('div', { 'data-probe': probeProps.tabKey, 'data-visible': String(vis) });
				};
			},
			unmounted() {
				mountedSet.delete(this.tabKey);
				visibleMap.delete(this.tabKey);
			},
		});

		const host = mountApp(defineComponent({
			setup() {
				return () => h(MkTimelineSwiper, {
					tab: activeTab.value,
					'onUpdate:tab': (next: string) => { activeTab.value = next; },
					tabs,
					enabled: false,
					maxCachedSlides: 6,
				}, {
					slide: ({ tabKey }: { tabKey: string }) => h(Probe, { tabKey }),
				});
			},
		}));

		expect(mountedSet.has('t0')).toBe(true);
		expect(visibleMap.get('t0')).toBe(true);
		const t1Slide = host.querySelector('[data-timeline-slide="t1"]') as HTMLElement;
		expect(t1Slide.hasAttribute('inert')).toBe(true);

		for (const nextKey of ['t1', 't2', 't3', 't4', 't5', 't6']) {
			activeTab.value = nextKey;
			await nextTick();
		}

		expect(mountedSet.has('t0')).toBe(false);
		expect(mountedSet.size).toBe(6);
		expect(visibleMap.get('t6')).toBe(true);
		expect(visibleMap.get('t5')).toBe(false);
		const t5Slide = host.querySelector('[data-timeline-slide="t5"]') as HTMLElement;
		const t6Slide = host.querySelector('[data-timeline-slide="t6"]') as HTMLElement;
		expect(t5Slide.hasAttribute('inert')).toBe(true);
		expect(t6Slide.hasAttribute('inert')).toBe(false);
	});

	test('emits scrollChange per slide and restores saved scrollTop when remounted', async () => {
		const tabs = [{ key: 'home' }, { key: 'local' }, { key: 'global' }];
		const activeTab = ref('home');
		const saved = new Map<string, number>([['local', 360]]);

		const host = mountApp(defineComponent({
			setup() {
				return () => h(MkTimelineSwiper, {
					tab: activeTab.value,
					'onUpdate:tab': (next: string) => { activeTab.value = next; },
					tabs,
					enabled: false,
					maxCachedSlides: 1,
					getSavedScrollTop: (k: string) => saved.get(k) ?? 0,
					onScrollChange: (k: string, top: number) => { saved.set(k, top); },
				}, {
					slide: ({ tabKey }: { tabKey: string }) => h('div', { 'data-content': tabKey, style: 'height: 2000px' }),
				});
			},
		}));

		const homeSlide = host.querySelector('[data-timeline-slide="home"]') as HTMLElement;
		Object.defineProperty(homeSlide, 'scrollHeight', { value: 2000, configurable: true });
		Object.defineProperty(homeSlide, 'clientHeight', { value: 500, configurable: true });
		homeSlide.scrollTop = 240;
		homeSlide.dispatchEvent(new Event('scroll'));
		expect(saved.get('home')).toBe(240);

		const localSlide = host.querySelector('[data-timeline-slide="local"]') as HTMLElement;
		Object.defineProperty(localSlide, 'scrollHeight', { value: 2000, configurable: true });
		Object.defineProperty(localSlide, 'clientHeight', { value: 500, configurable: true });

		activeTab.value = 'local';
		await nextTick();
		await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));
		expect(localSlide.scrollTop).toBe(360);
	});
});

describe('MkPageHeader.tabs swipeHint interpolation & action-only tabs', () => {
	test('handles action-only tabs without key and interpolates highlight during swipeHint', async () => {
		const activeTab = ref('home');
		const swipeHint = ref<TimelineSwipeHint | null>(null);
		const actionClicked = vi.fn();
		const tabs = [
			{ key: 'home', title: 'Home', icon: 'ti ti-home', iconOnly: true },
			{ key: 'local', title: 'Local', icon: 'ti ti-planet', iconOnly: true },
			{ title: 'Lists', icon: 'ti ti-list', iconOnly: true, onClick: actionClicked },
		] as Tab[];

		const host = mountApp(defineComponent({
			setup() {
				provide(DI.timelineSwipeHint, swipeHint);
				return () => h(MkPageHeaderTabs, {
					tab: activeTab.value,
					tabs,
					'onUpdate:tab': (k: string) => { activeTab.value = k; },
				});
			},
		}));

		const buttons = host.querySelectorAll('button');
		expect(buttons.length).toBe(3);
		expect(buttons[0].getAttribute('aria-current')).toBe('true');
		expect(buttons[2].getAttribute('aria-current')).toBeNull();

		vi.spyOn(buttons[0], 'getBoundingClientRect').mockReturnValue({
			left: 0, right: 80, top: 0, bottom: 40, width: 80, height: 40, x: 0, y: 0, toJSON: () => ({}),
		});
		vi.spyOn(buttons[1], 'getBoundingClientRect').mockReturnValue({
			left: 80, right: 120, top: 0, bottom: 40, width: 40, height: 40, x: 80, y: 0, toJSON: () => ({}),
		});

		swipeHint.value = { fromKey: 'home', toKey: 'local', progress: 0.5 };
		await nextTick();

		const highlight = host.firstElementChild!.lastElementChild as HTMLElement;
		expect(highlight.style.transition).toBe('none');
		expect(highlight.style.width).not.toBe('');
		expect(highlight.style.left).not.toBe('');

		swipeHint.value = null;
		await nextTick();
		await nextTick();
		expect(highlight.style.transition).toBe('');

		buttons[2].click();
		expect(actionClicked).toHaveBeenCalledTimes(1);
		expect(activeTab.value).toBe('home');
	});
});
