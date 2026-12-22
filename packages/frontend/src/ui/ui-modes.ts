/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { hideUiSwitchSplash, showUiSwitchSplash } from '@@/js/ui-switch-splash.js';
import type { MenuItem } from '@/types/menu.js';
import type { UiMode } from './ui-mode-detect.js';
import { getCurrentUiMode, UI_MODES } from './ui-mode-detect.js';
import { i18n } from '@/i18n.js';
import { miLocalStorage } from '@/local-storage.js';
import { unisonReload } from '@/utility/unison-reload.js';

export type { UiMode };
export { UI_MODES, getCurrentUiMode };

let uiSwitchInFlight = false;
let uiSwitchGeneration = 0;

function abortUiSwitch(): void {
	uiSwitchGeneration += 1;
	uiSwitchInFlight = false;
	hideUiSwitchSplash();
}

export function switchUiMode(target: UiMode): void {
	if (uiSwitchInFlight) return;
	const generation = ++uiSwitchGeneration;
	uiSwitchInFlight = true;
	try {
		miLocalStorage.removeItem('ui_temp');
		miLocalStorage.setItem('ui', target);
		if (target === 'pakki') {
			const docScheme = typeof window !== 'undefined' ? window.document.documentElement.dataset.colorScheme : undefined;
			if (docScheme === 'dark' || docScheme === 'light') {
				miLocalStorage.setItem('colorScheme', docScheme);
			}
		} else {
			miLocalStorage.removeItem('pakkiBootTheme');
		}
		showUiSwitchSplash(target, () => {
			if (generation === uiSwitchGeneration) {
				uiSwitchGeneration += 1;
				uiSwitchInFlight = false;
			}
		});
		if (typeof window !== 'undefined') {
			try {
				window.history.replaceState(null, '', '/');
			} catch {
			}
		}
		uiSwitchInFlight = false;
		unisonReload('/');
	} catch (err) {
		abortUiSwitch();
		throw err;
	}
}

export function createSwitchUiMenuItems(rawUi: string | null | undefined = null): MenuItem[] {
	const current = getCurrentUiMode(rawUi);

	return [{
		text: i18n.ts.default,
		active: current === 'default',
		action: () => switchUiMode('default'),
	}, {
		text: i18n.ts.deck,
		active: current === 'deck',
		action: () => switchUiMode('deck'),
	}, {
		text: i18n.ts.pakki,
		active: current === 'pakki',
		action: () => switchUiMode('pakki'),
	}];
}
