<!--
SPDX-FileCopyrightText: syuilo and misskey-project
SPDX-License-Identifier: AGPL-3.0-only
-->

<template>
<component :is="prefer.s.enablePullToRefresh ? MkPullToRefresh : 'div'" :refresher="() => reloadTimeline()">
	<MkPagination v-if="paginationQuery" ref="pagingComponent" :pagination="paginationQuery" @queue="emit('queue', $event)">
		<template #empty><MkResult type="empty" :text="i18n.ts.noNotes"/></template>

		<template #default="{ items: notes }">
			<MkVirtualList :items="notes" :estimatedHeight="250" :gap="noGap ? 0 : 12" :class="[$style.root, { [$style.noGap]: noGap }]" :animate="prefer.s.animation">
				<template #default="{ item: note }">
					<div :class="{ '_gaps': !noGap }">
						<DynamicNote :class="$style.note" :note="note as Misskey.entities.Note" :withHardMute="true" :data-scroll-anchor="note.id" @vue:mounted="onFirstNoteMounted"/>
						<MkAd v-if="(note as TimelineNote)._shouldInsertAd_" :preferForms="['horizontal', 'horizontal-big']" :class="$style.ad"/>
					</div>
				</template>
			</MkVirtualList>
		</template>
	</MkPagination>
</component>
</template>

<script lang="ts" setup>
import { markBootPhase } from '@@/js/telemetry/index.js';
import { shallowRef, computed, watch, onUnmounted, provide, inject, useTemplateRef } from 'vue';
import * as Misskey from 'misskey-js';
import type { BasicTimelineType } from '@/timelines.js';
import type { Paging } from '@/components/MkPagination.vue';
import MkPullToRefresh from '@/components/MkPullToRefresh.vue';
import { useStream } from '@/stream.js';
import * as sound from '@/utility/sound.js';
import { $i } from '@/i.js';
import { instance } from '@/instance.js';
import { prefer } from '@/preferences.js';
import DynamicNote from '@/components/DynamicNote.vue';
import MkPagination from '@/components/MkPagination.vue';
import { i18n } from '@/i18n.js';
import MkVirtualList from '@/components/MkVirtualList.vue';
import { isDirectMessageNote } from '@/utility/unified-chat.js';
import { markFrontendBootSettled } from '@/utility/route-warmup.js';
import { DI } from '@/di.js';

function onFirstNoteMounted(): void {
	markBootPhase('first_note');
	markFrontendBootSettled();
}

const props = withDefaults(defineProps<{
	src: BasicTimelineType | 'mentions' | 'directs' | 'list' | 'antenna' | 'channel' | 'role';
	list?: string;
	antenna?: string;
	untilDate?: number;
	channel?: string;
	role?: string;
	sound?: boolean;
	withRenotes?: boolean;
	withReplies?: boolean;
	withBots?: boolean;
	withSensitive?: boolean;
	onlyFiles?: boolean;
}>(), {
	withRenotes: true,
	withReplies: false,
	withSensitive: true,
	onlyFiles: false,
	withBots: true,
});

const emit = defineEmits<{
	(ev: 'note'): void;
	(ev: 'queue', count: number): void;
}>();

provide('inTimeline', true);
provide('tl_withSensitive', computed(() => props.withSensitive));
provide('inChannel', computed(() => props.src === 'channel'));

type TimelineQueryType = {
	antennaId?: string,
	untilDate?: number,
	withRenotes?: boolean,
	withReplies?: boolean,
	withFiles?: boolean,
	withBots?: boolean,
	excludeDirectMessages?: boolean,
	visibility?: string,
	listId?: string,
	channelId?: string,
	roleId?: string
};

const pagingComponent = useTemplateRef('pagingComponent');
const panelVisible = inject(DI.timelinePanelVisible, null);
const GLOBAL_OFFSCREEN_DISCONNECT_MS = 5000;
let globalOffscreenTimer: number | null = null;
let pausedByOffscreen = false;
let hasActivatedOnce = panelVisible == null || panelVisible.value;

let tlNotesCount = 0;

type TimelineNote = Misskey.entities.Note & { _shouldInsertAd_?: boolean };

function prepend(note: TimelineNote) {
	if (pagingComponent.value == null) return;
	if (props.src !== 'directs' && isDirectMessageNote(note)) return;

	tlNotesCount++;

	if (instance.notesPerOneAd > 0 && tlNotesCount % instance.notesPerOneAd === 0) {
		note._shouldInsertAd_ = true;
	}

	pagingComponent.value.prepend(note);

	emit('note');

	if (props.sound && (panelVisible == null || panelVisible.value)) {
		sound.playMisskeySfx($i && (note.userId === $i.id) ? 'noteMy' : 'note');
	}
}

let connection: Pick<Misskey.IChannelConnection, 'dispose'> | null = null;
let connection2: Pick<Misskey.IChannelConnection, 'dispose'> | null = null;
const paginationQuery = shallowRef<Paging | null>(null);
const noGap = !prefer.s.showGapBetweenNotesInTimeline;

const stream = useStream();

function connectChannel() {
	if (props.src === 'antenna') {
		if (props.antenna == null) return;
		connection = stream.useChannel('antenna', {
			antennaId: props.antenna,
		}).on('note', prepend);
	} else if (props.src === 'home') {
		connection = stream.useChannel('homeTimeline', {
			withRenotes: props.withRenotes,
			withFiles: props.onlyFiles ? true : undefined,
		}).on('note', prepend);
		connection2 = stream.useChannel('main');
	} else if (props.src === 'local') {
		connection = stream.useChannel('localTimeline', {
			withRenotes: props.withRenotes,
			withReplies: props.withReplies,
			withFiles: props.onlyFiles ? true : undefined,
			withBots: props.withBots,
		}).on('note', prepend);
	} else if (props.src === 'social') {
		connection = stream.useChannel('hybridTimeline', {
			withRenotes: props.withRenotes,
			withReplies: props.withReplies,
			withFiles: props.onlyFiles ? true : undefined,
			withBots: props.withBots,
		}).on('note', prepend);
	} else if (props.src === 'bubble') {
		connection = stream.useChannel('bubbleTimeline', {
			withRenotes: props.withRenotes,
			withFiles: props.onlyFiles ? true : undefined,
			withBots: props.withBots,
		}).on('note', prepend);
	} else if (props.src === 'global') {
		connection = stream.useChannel('globalTimeline', {
			withRenotes: props.withRenotes,
			withFiles: props.onlyFiles ? true : undefined,
			withBots: props.withBots,
		}).on('note', prepend);
	} else if (props.src === 'mentions') {
		connection = stream.useChannel('main').on('mention', prepend);
	} else if (props.src === 'directs') {
		const onNote = note => {
			if (note.visibility === 'specified') {
				prepend(note);
			}
		};
		connection = stream.useChannel('main').on('mention', onNote);
	} else if (props.src === 'list') {
		if (props.list == null) return;
		connection = stream.useChannel('userList', {
			withRenotes: props.withRenotes,
			withFiles: props.onlyFiles ? true : undefined,
			listId: props.list,
		}).on('note', prepend);
	} else if (props.src === 'channel') {
		if (props.channel == null) return;
		connection = stream.useChannel('channel', {
			withRenotes: props.withRenotes,
			withFiles: props.onlyFiles ? true : undefined,
			channelId: props.channel,
		}).on('note', prepend);
	} else if (props.src === 'role') {
		if (props.role == null) return;
		connection = stream.useChannel('roleTimeline', {
			roleId: props.role,
		}).on('note', prepend);
	}
}

function clearGlobalOffscreenTimer() {
	if (globalOffscreenTimer != null) {
		window.clearTimeout(globalOffscreenTimer);
		globalOffscreenTimer = null;
	}
}

function disconnectChannel() {
	if (connection) {
		connection.dispose();
		connection = null;
	}
	if (connection2) {
		connection2.dispose();
		connection2 = null;
	}
}

function updatePaginationQuery() {
	let endpoint: keyof Misskey.Endpoints | null;
	let query: TimelineQueryType | null;

	if (props.src === 'antenna') {
		endpoint = 'antennas/notes';
		query = {
			untilDate: props.untilDate,
			antennaId: props.antenna,
			excludeDirectMessages: true,
		};
	} else if (props.src === 'home') {
		endpoint = 'notes/timeline';
		query = {
			withRenotes: props.withRenotes,
			withFiles: props.onlyFiles ? true : undefined,
			withBots: props.withBots,
			excludeDirectMessages: true,
		};
	} else if (props.src === 'local') {
		endpoint = 'notes/local-timeline';
		query = {
			withRenotes: props.withRenotes,
			withReplies: props.withReplies,
			withFiles: props.onlyFiles ? true : undefined,
			withBots: props.withBots,
		};
	} else if (props.src === 'social') {
		endpoint = 'notes/hybrid-timeline';
		query = {
			withRenotes: props.withRenotes,
			withReplies: props.withReplies,
			withFiles: props.onlyFiles ? true : undefined,
			withBots: props.withBots,
			excludeDirectMessages: true,
		};
	} else if (props.src === 'bubble') {
		endpoint = 'notes/bubble-timeline';
		query = {
			withRenotes: props.withRenotes,
			withFiles: props.onlyFiles ? true : undefined,
			withBots: props.withBots,
		};
	} else if (props.src === 'global') {
		endpoint = 'notes/global-timeline';
		query = {
			withRenotes: props.withRenotes,
			withFiles: props.onlyFiles ? true : undefined,
			withBots: props.withBots,
		};
	} else if (props.src === 'mentions') {
		endpoint = 'notes/mentions';
		query = {
			excludeDirectMessages: true,
		};
	} else if (props.src === 'directs') {
		endpoint = 'notes/mentions';
		query = {
			visibility: 'specified',
		};
	} else if (props.src === 'list') {
		endpoint = 'notes/user-list-timeline';
		query = {
			withRenotes: props.withRenotes,
			withFiles: props.onlyFiles ? true : undefined,
			listId: props.list,
			excludeDirectMessages: true,
		};
	} else if (props.src === 'channel') {
		endpoint = 'channels/timeline';
		query = {
			withRenotes: props.withRenotes,
			withFiles: props.onlyFiles ? true : undefined,
			channelId: props.channel,
		};
	} else if (props.src === 'role') {
		endpoint = 'roles/notes';
		query = {
			roleId: props.role,
		};
	} else {
		endpoint = null;
		query = null;
	}

	if (endpoint && query) {
		paginationQuery.value = {
			endpoint: endpoint,
			limit: 20,
			params: query,
		};
	} else {
		paginationQuery.value = null;
	}
}

function syncGlobalOffscreenGate() {
	clearGlobalOffscreenTimer();
	if (panelVisible == null || props.src !== 'global' || prefer.s.disableStreamingTimeline) {
		pausedByOffscreen = false;
		return;
	}
	if (!panelVisible.value) {
		globalOffscreenTimer = window.setTimeout(() => {
			globalOffscreenTimer = null;
			if (!panelVisible.value && props.src === 'global') {
				disconnectChannel();
				pausedByOffscreen = true;
			}
		}, GLOBAL_OFFSCREEN_DISCONNECT_MS);
	} else if (pausedByOffscreen) {
		pausedByOffscreen = false;
		if (connection == null) {
			connectChannel();
		}
	}
}

function refreshEndpointAndChannel() {
	clearGlobalOffscreenTimer();
	pausedByOffscreen = false;
	if (!hasActivatedOnce) {
		disconnectChannel();
		paginationQuery.value = null;
		return;
	}
	if (!prefer.s.disableStreamingTimeline) {
		disconnectChannel();
		if (panelVisible != null && !panelVisible.value && props.src === 'global') {
			pausedByOffscreen = true;
		} else {
			connectChannel();
		}
	}

	updatePaginationQuery();
}

if (panelVisible != null) {
	watch(panelVisible, (visible) => {
		if (visible && !hasActivatedOnce) {
			hasActivatedOnce = true;
			refreshEndpointAndChannel();
			return;
		}
		syncGlobalOffscreenGate();
	});
}

// デッキのリストカラムでwithRenotesを変更した場合に自動的に更新されるようにさせる
// IDが切り替わったら切り替え先のTLを表示させたい
watch(() => [props.list, props.antenna, props.channel, props.role, props.withRenotes, props.withReplies, props.onlyFiles, props.withBots], refreshEndpointAndChannel);

// withSensitiveはクライアントで完結する処理のため、単にリロードするだけでOK
watch(() => props.withSensitive, () => {
	if (hasActivatedOnce) {
		void reloadTimeline();
	}
});

// 初回表示用
refreshEndpointAndChannel();

onUnmounted(() => {
	clearGlobalOffscreenTimer();
	disconnectChannel();
});

function reloadTimeline() {
	return new Promise<void>((res) => {
		if (pagingComponent.value == null) return;

		tlNotesCount = 0;

		pagingComponent.value.reload().then(() => {
			res();
		});
	});
}

defineExpose({
	reloadTimeline,
});
</script>

<style lang="scss" module>
.root {
	container-type: inline-size;

	&.noGap {
		background: var(--MI_THEME-panel);

		.note:not(:empty) {
			border-bottom: solid 0.5px var(--MI_THEME-divider);
		}

		.ad {
			padding: 8px;
			background-size: auto auto;
			background-image: repeating-linear-gradient(45deg, transparent, transparent 8px, var(--MI_THEME-bg) 8px, var(--MI_THEME-bg) 14px);
			border-bottom: solid 0.5px var(--MI_THEME-divider);
		}
	}

	&:not(.noGap) {
		background: var(--MI_THEME-bg);

		.note {
			background: var(--MI_THEME-panel);
			border-radius: var(--MI-radius);
		}
	}
}

.ad:empty {
	display: none;
}
</style>
