/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { domainToUnicode } from 'node:url';
import * as mfm from 'mfm-js';
import { safeDecodeURIComponent } from '@/misc/safe-decode-uri-component.js';

export const MAX_KEYWORD_URL_SCAN_LENGTH = 65536;

export function extractUrlsForKeyWordCheck(text: string, maxLength = MAX_KEYWORD_URL_SCAN_LENGTH): string[] {
	if (!text.includes('://')) return [];

	const bounded = text.slice(0, maxLength);
	const nodes = mfm.parse(bounded);
	const urlNodes = mfm.extract(nodes, (node) => node.type === 'url' || node.type === 'link') as (mfm.MfmUrl | mfm.MfmLink)[];

	const rawCandidates: string[] = urlNodes.map(node => node.props.url);
	const seenRaw = new Set(rawCandidates);
	for (const match of bounded.matchAll(/<(https?:\/\/[^\s<>]+)>/gi)) {
		if (!seenRaw.has(match[1])) {
			seenRaw.add(match[1]);
			rawCandidates.push(match[1]);
		}
	}

	const urls: string[] = [];
	for (const rawUrl of rawCandidates) {
		let url: URL;
		try {
			url = new URL(rawUrl);
		} catch {
			continue;
		}

		const hostname = domainToUnicode(url.hostname) || url.hostname;
		const port = url.port !== '' ? `:${url.port}` : '';
		urls.push(url.href);
		urls.push(`${url.protocol}//${hostname}${port}${safeDecodeURIComponent(url.pathname)}${safeDecodeURIComponent(url.search)}${safeDecodeURIComponent(url.hash)}`);
	}

	return urls;
}
