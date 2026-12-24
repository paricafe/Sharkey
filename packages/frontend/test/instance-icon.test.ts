/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { createApp, h } from 'vue';
import MkInstanceIcon from '@/components/MkInstanceIcon.vue';

describe('MkInstanceIcon', () => {
	let container: HTMLDivElement;

	beforeEach(() => {
		vi.useFakeTimers();
		container = window.document.createElement('div');
		window.document.body.append(container);
	});

	afterEach(() => {
		window.document.body.innerHTML = '';
		vi.useRealTimers();
	});

	test('renders Santa hat during Dec 20-27 and hides it outside with Sharkey fallback icon', () => {
		vi.setSystemTime(new Date(2026, 11, 24, 12, 0, 0));
		const appInSeason = createApp(() => h(MkInstanceIcon, { src: 'https://example.test/logo.png' }));
		appInSeason.mount(container);
		expect(container.querySelector('img')?.getAttribute('src')).toBe('https://example.test/logo.png');
		expect(container.querySelector('svg[aria-hidden="true"]')).not.toBeNull();
		appInSeason.unmount();

		vi.setSystemTime(new Date(2026, 11, 19, 23, 59, 59));
		const appBefore = createApp(() => h(MkInstanceIcon, { src: '' }));
		appBefore.mount(container);
		expect(container.querySelector('img')?.getAttribute('src')).toBe('/static-assets/icons/shweet.png');
		expect(container.querySelector('svg')).toBeNull();
		appBefore.unmount();

		vi.setSystemTime(new Date(2026, 11, 28, 0, 0, 0));
		const appAfter = createApp(() => h(MkInstanceIcon, { src: null }));
		appAfter.mount(container);
		expect(container.querySelector('img')?.getAttribute('src')).toBe('/static-assets/icons/shweet.png');
		expect(container.querySelector('svg')).toBeNull();
		appAfter.unmount();
	});

	test('respects seasonalHat=false, wide=true and unique gradient IDs per instance', () => {
		vi.setSystemTime(new Date(2026, 11, 25, 12, 0, 0));
		const app = createApp(() => h('div', null, [
			h(MkInstanceIcon, { src: '/a.png' }),
			h(MkInstanceIcon, { src: '/b.png', wide: true }),
			h(MkInstanceIcon, { src: '/c.png', seasonalHat: false }),
		]));
		app.mount(container);
		const svgs = container.querySelectorAll('svg[aria-hidden="true"]');
		expect(svgs.length).toBe(2);
		const wideSpan = container.querySelectorAll('span')[1];
		expect(wideSpan?.className).toContain('wide');
		const gradIds = Array.from(container.querySelectorAll('linearGradient')).map((el) => el.id);
		expect(new Set(gradIds).size).toBe(gradIds.length);
		app.unmount();
	});
});
