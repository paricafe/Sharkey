/*
 * SPDX-FileCopyrightText: Sharkey contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { describe, expect, test } from '@jest/globals';
import { resolveFrontendEntry } from '@/config.js';

describe('resolveFrontendEntry', () => {
	test('includes static dependency styles once without preloading lazy pages', () => {
		const manifest = {
			app: { file: 'app.js', css: ['app.css'], imports: ['header', 'timeline'], dynamicImports: ['settings'] },
			header: { file: 'header.js', imports: ['shared'], css: ['header.css'] },
			timeline: { file: 'timeline.js', imports: ['shared'], css: ['shared.css', 'timeline.css'] },
			shared: { file: 'shared.js', imports: ['app'], css: ['shared.css'] },
			settings: { file: 'settings.js', css: ['settings.css'] },
		};

		const entry = resolveFrontendEntry(manifest, 'app');
		expect(entry.file).toBe('app.js');
		expect(entry.css).toEqual(['app.css', 'shared.css', 'header.css', 'timeline.css']);
		expect(entry.preloads).toEqual(['header.js', 'shared.js', 'timeline.js']);
		expect(manifest.app.css).toEqual(['app.css']);
	});

	test('finds styles through chunks without their own CSS', () => {
		const manifest = {
			app: { file: 'app.js', imports: ['common'] },
			common: { file: 'common.js', imports: ['emoji'] },
			emoji: { file: 'emoji.js', css: ['emoji.css'] },
		};

		expect(resolveFrontendEntry(manifest, 'app').css).toEqual(['emoji.css']);
	});

	test('keeps the development entry usable without a build manifest', () => {
		const file = 'src/_boot_.ts';
		expect(resolveFrontendEntry({ [file]: { file } }, file)).toEqual({ file, css: [], preloads: [] });
	});
});
