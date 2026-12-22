/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import type { Directive } from 'vue';
import { prefer } from '@/preferences.js';

const cleanups = new WeakMap<HTMLElement, () => void>();

const bounceKeyframes: Keyframe[] = [
	{ offset: 0, transform: 'scale(0.9)', easing: 'ease' },
	{ offset: 0.25, transform: 'scale(1.25)', easing: 'ease' },
	{ offset: 0.5, transform: 'scale(0.9)', easing: 'ease' },
	{ offset: 0.75, transform: 'scale(1.1)', easing: 'ease' },
	{ offset: 1, transform: 'scale(1)', easing: 'ease' },
];

export default {
	mounted(el) {
		if (prefer.s.animation === false) return;

		const target = el.children[0];
		if (target == null) return;

		const abortController = new AbortController();
		let bounceAnimation: Animation | null = null;
		const cancel = () => {
			abortController.abort();
			bounceAnimation?.cancel();
			bounceAnimation = null;
			target.classList.remove('_anime_bounce_standBy', '_anime_bounce_ready');
		};
		cleanups.set(el, cancel);

		target.classList.add('_anime_bounce_standBy');

		el.addEventListener('mousedown', () => {
			target.classList.add('_anime_bounce_standBy', '_anime_bounce_ready');
		}, { signal: abortController.signal });

		target.addEventListener('mouseleave', () => {
			target.classList.remove('_anime_bounce_ready');
		}, { signal: abortController.signal });

		el.addEventListener('click', () => {
			target.classList.remove('_anime_bounce_ready');
			bounceAnimation?.cancel();
			if (typeof target.animate === 'function') {
				bounceAnimation = target.animate(bounceKeyframes, { duration: 480 });
			}
		}, { signal: abortController.signal });
	},

	beforeUnmount(el) {
		const cancel = cleanups.get(el);
		if (cancel) {
			cancel();
			cleanups.delete(el);
		}
	},
} as Directive<HTMLElement>;
