/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { computed } from 'vue';
import { isEventTabVisibleForUser } from '@@/js/events/event-tab.js';
import { instance } from '@/instance.js';
import { $i } from '@/i.js';

export const activeEventTab = computed(() => {
	const event = instance.activeEventTab;
	return isEventTabVisibleForUser(event, { signedIn: !!$i, isLocalUser: $i?.host === null }) ? event : null;
});

export const eventIcon = computed(() => ({
	sparkle: 'ph-sparkle ph-bold ph-lg',
	cake: 'ph-cake ph-bold ph-lg',
	gift: 'ph-gift ph-bold ph-lg',
	confetti: 'ph-confetti ph-bold ph-lg',
}[activeEventTab.value?.icon ?? 'sparkle']));
