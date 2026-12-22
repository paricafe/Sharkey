/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { describe, expect, test } from '@jest/globals';
import { safeDecodeURIComponent } from '@/misc/safe-decode-uri-component.js';
import { extractUrlsForKeyWordCheck, MAX_KEYWORD_URL_SCAN_LENGTH } from '@/misc/extract-urls-for-keyword-check.js';

describe('safeDecodeURIComponent', () => {
	test('decodes valid percent-encoded UTF-8 sequences', () => {
		expect(safeDecodeURIComponent('/%E7%A6%81%E6%AD%A2')).toBe('/禁止');
		expect(safeDecodeURIComponent('%F0%9F%98%80')).toBe('😀');
	});

	test('preserves malformed escape sequences without throwing', () => {
		expect(safeDecodeURIComponent('%E7%A6')).toBe('%E7%A6');
		expect(safeDecodeURIComponent('%zz')).toBe('%zz');
	});

	test('decodes valid UTF-8 runs mixed with invalid escapes and rejects overlong/surrogate bytes', () => {
		expect(safeDecodeURIComponent('%E7%A6%81%FF%E6%AD%A2')).toBe('禁%FF止');
		expect(safeDecodeURIComponent('%E7%A6%E7%A6%81')).toBe('%E7%A6禁');
		expect(safeDecodeURIComponent('%zz%E7%A6%81')).toBe('%zz禁');
		expect(safeDecodeURIComponent('%C0%AF')).toBe('%C0%AF');
		expect(safeDecodeURIComponent('%E0%80%AF')).toBe('%E0%80%AF');
		expect(safeDecodeURIComponent('%ED%A0%80')).toBe('%ED%A0%80');
		expect(safeDecodeURIComponent('%F4%90%80%80')).toBe('%F4%90%80%80');
	});
});

describe('extractUrlsForKeyWordCheck', () => {
	test('returns empty array when text has no URL', () => {
		expect(extractUrlsForKeyWordCheck('')).toEqual([]);
		expect(extractUrlsForKeyWordCheck('hello world')).toEqual([]);
	});

	test('normalizes percent-encoded, uppercase, fullwidth, punycode, and markdown link hosts', () => {
		expect(extractUrlsForKeyWordCheck('https://%65xample.com/')).toContain('https://example.com/');
		expect(extractUrlsForKeyWordCheck('https://exa%6Dple%2Ecom:8080/')).toContain('https://example.com:8080/');
		expect(extractUrlsForKeyWordCheck('https://EXAMPLE.com/')).toContain('https://example.com/');
		expect(extractUrlsForKeyWordCheck('<https://ｅｘａｍｐｌｅ．com/>')).toContain('https://example.com/');
		expect(extractUrlsForKeyWordCheck('<https://example。com/>')).toContain('https://example.com/');
		expect(extractUrlsForKeyWordCheck('[label](https://%65xample.com/)')).toContain('https://example.com/');
		expect(extractUrlsForKeyWordCheck('https://xn--r8jz45g.jp/')).toEqual([
			'https://xn--r8jz45g.jp/',
			'https://例え.jp/',
		]);
	});

	test('decodes path/query/hash escapes and respects max scan length', () => {
		expect(extractUrlsForKeyWordCheck('https://example.com/%E7%A6%81%E6%AD%A2/%E7%A6?q=%E7%A6%81%FF%E6%AD%A2#%E7%A6%E7%A6%81')).toContain(
			'https://example.com/禁止/%E7%A6?q=禁%FF止#%E7%A6禁',
		);
		const padding = 'a'.repeat(MAX_KEYWORD_URL_SCAN_LENGTH);
		expect(extractUrlsForKeyWordCheck(`${padding} https://%65xample.com/`)).toEqual([]);
	});
});
