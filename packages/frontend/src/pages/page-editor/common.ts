/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import type { entities } from 'misskey-js';
import { i18n } from '@/i18n.js';

export function getPageBlockList(): { value: entities.PageBlock['type']; text: string }[] {
	return [
		{ value: 'section', text: i18n.ts._pages.blocks.section },
		{ value: 'text', text: i18n.ts._pages.blocks.text },
		{ value: 'image', text: i18n.ts._pages.blocks.image },
		{ value: 'note', text: i18n.ts._pages.blocks.note },
	];
}

export function createPageBlock(id: string, type: entities.PageBlock['type']): entities.PageBlock {
	switch (type) {
		case 'section': return { id, type, title: '', children: [] };
		case 'text': return { id, type, text: '' };
		case 'note': return { id, type, detailed: false, note: null };
		case 'image': return { id, type, fileId: null };
	}
}
