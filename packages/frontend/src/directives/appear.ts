/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { getScrollContainer } from '@@/js/scroll.js';
import type { Directive, DirectiveBinding } from 'vue';

type AppearState = {
	observer: IntersectionObserver;
	fn: () => unknown;
};

const states = new WeakMap<HTMLElement, AppearState>();

function teardown(el: HTMLElement): void {
	const existing = states.get(el);
	if (!existing) return;
	existing.observer.disconnect();
	states.delete(el);
}

function syncObserver(el: HTMLElement, fn: (() => unknown) | null | undefined): void {
	if (fn == null) {
		teardown(el);
		return;
	}

	const existing = states.get(el);
	if (existing) {
		existing.fn = fn;
		return;
	}

	if (typeof IntersectionObserver !== 'function') return;

	const observer = new IntersectionObserver(entries => {
		if (entries.some(entry => entry.isIntersecting)) {
			states.get(el)?.fn();
		}
	}, {
		root: getScrollContainer(el),
		rootMargin: '200px 0px',
	});

	states.set(el, { observer, fn });
	observer.observe(el);
}

export default {
	mounted(src: HTMLElement, binding: DirectiveBinding<(() => unknown) | null | undefined>) {
		syncObserver(src, binding.value);
	},

	updated(src: HTMLElement, binding: DirectiveBinding<(() => unknown) | null | undefined>) {
		syncObserver(src, binding.value);
	},

	beforeUnmount(src: HTMLElement) {
		teardown(src);
	},

	unmounted(src: HTMLElement) {
		teardown(src);
	},
} as Directive;
