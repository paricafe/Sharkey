<!--
SPDX-FileCopyrightText: syuilo and misskey-project
SPDX-License-Identifier: AGPL-3.0-only
-->

<template>
<PageWithHeader
	v-model:tab="tab"
	:actions="headerActions"
	:tabs="activeHeaderTabs"
	:swipable="false"
	:independentScroll="true"
	:displayMyAvatar="true"
	@scrollToTop="onScrollToTop"
>
	<MkTimelineSwiper
		ref="swiperRef"
		v-model:tab="tab"
		:tabs="swipeableTabs"
		:enabled="prefer.r.enableHorizontalSwipe.value"
		:getSavedScrollTop="getSavedScrollTop"
		@scrollChange="saveScrollTop"
		@swipeHint="(h) => { swipeHint = h; }"
	>
		<template #slide="{ tabKey, isActive }">
			<div v-if="tabKey === TIMELINE_EVENT_TAB_KEY && activeEventTab" :class="$style.eventPane">
				<MkTimelineEventPane :key="activeEventTab.id" :eventTab="activeEventTab" :active="isActive"/>
			</div>
			<div v-else class="_spacer" style="--MI_SPACER-w: 800px;">
				<MkInfo
					v-if="isBasicTimeline(tabKey) && !store.r.timelineTutorials.value[tabKey]"
					style="margin-bottom: var(--MI-margin);"
					closable
					@close="closeTutorial(tabKey)"
				>
					{{ i18n.ts._timelineDescription[tabKey] }}
				</MkInfo>
				<MkPostForm
					v-if="prefer.r.showFixedPostForm.value && isActive"
					:class="$style.postForm"
					class="_panel"
					fixed
					style="margin-bottom: var(--MI-margin);"
				/>
				<div v-if="(queueByTab[tabKey] ?? 0) > 0" :class="$style.new">
					<button class="_buttonPrimary" :class="$style.newButton" @click="onScrollToTop">{{ i18n.ts.newNoteRecived }}</button>
				</div>
				<MkTimeline
					:ref="(el) => setTimelineRef(tabKey, el)"
					:key="getTimelineRenderKey(tabKey as TimelinePageSrc)"
					:class="$style.tl"
					:src="tabKey.startsWith('list:') ? 'list' : tabKey as BasicTimelineType"
					:list="tabKey.split(':')[1]"
					:withRenotes="withRenotes"
					:withReplies="getTabWithReplies(tabKey as TimelinePageSrc)"
					:withSensitive="withSensitive"
					:onlyFiles="getTabOnlyFiles(tabKey as TimelinePageSrc)"
					:withBots="withBots"
					:sound="true"
					@queue="(q) => onQueueUpdated(tabKey, q)"
				/>
			</div>
		</template>
	</MkTimelineSwiper>
</PageWithHeader>
</template>

<script lang="ts" setup>
import { computed, watch, provide, useTemplateRef, ref, reactive, shallowRef, onMounted, onActivated, onDeactivated, onUnmounted } from 'vue';
import { TIMELINE_EVENT_TAB_KEY } from '@@/js/events/event-tab.js';
import type { Tab } from '@/components/global/MkPageHeader.tabs.vue';
import type { MenuItem } from '@/types/menu.js';
import type { BasicTimelineType } from '@/timelines.js';
import type { TimelineSwipeHint } from '@/components/MkTimelineSwiper.vue';
import MkTimelineEventPane from '@/components/events/MkTimelineEventPane.vue';
import MkTimeline from '@/components/MkTimeline.vue';
import MkTimelineSwiper from '@/components/MkTimelineSwiper.vue';
import MkInfo from '@/components/MkInfo.vue';
import MkPostForm from '@/components/MkPostForm.vue';
import * as os from '@/os.js';
import { store } from '@/store.js';
import { i18n } from '@/i18n.js';
import { $i } from '@/i.js';
import { definePage } from '@/page.js';
import { antennasCache, userListsCache, favoritedChannelsCache } from '@/cache.js';
import { deviceKind } from '@/utility/device-kind.js';
import { deepMerge } from '@/utility/merge.js';
import { miLocalStorage } from '@/local-storage.js';
import { availableBasicTimelines, hasWithReplies, isAvailableBasicTimeline, isBasicTimeline, basicTimelineIconClass } from '@/timelines.js';
import { prefer } from '@/preferences.js';
import { activeEventTab, eventIcon } from '@/utility/event-tab.js';
import { useRouter } from '@/router.js';
import { DI } from '@/di.js';

provide('shouldOmitHeaderTitle', true);

type TimelineHandle = {
	reloadTimeline: () => Promise<void>;
};

const swiperRef = useTemplateRef('swiperRef');
const swipeHint = shallowRef<TimelineSwipeHint | null>(null);
const timelineRefs = new Map<string, TimelineHandle>();
const savedScrollTops = new Map<string, number>();
const queueByTab = reactive<Record<string, number>>({});
provide(DI.timelineSwipeHint, swipeHint);

function setTimelineRef(tabKey: string, el: unknown): void {
	if (el != null && typeof el === 'object' && 'reloadTimeline' in el && typeof (el as TimelineHandle).reloadTimeline === 'function') {
		timelineRefs.set(tabKey, el as TimelineHandle);
	} else {
		timelineRefs.delete(tabKey);
	}
}

function getSavedScrollTop(key: string): number {
	if (key === TIMELINE_EVENT_TAB_KEY) return 0;
	return savedScrollTops.get(key) ?? 0;
}

function saveScrollTop(key: string, scrollTop: number): void {
	if (key === TIMELINE_EVENT_TAB_KEY) return;
	savedScrollTops.set(key, Math.max(0, scrollTop));
}

type TimelinePageSrc = BasicTimelineType | `list:${string}`;
type TimelineTabKey = TimelinePageSrc | typeof TIMELINE_EVENT_TAB_KEY;

const props = defineProps<{
	initialTab?: string;
}>();

const srcWhenNotSignin = ref<'local' | 'bubble' | 'global'>(isAvailableBasicTimeline('local') ? 'local' : 'global');
const src = computed<TimelinePageSrc>(() => $i ? store.r.tl.value.src : srcWhenNotSignin.value);
const viewingEventTab = ref(props.initialTab === TIMELINE_EVENT_TAB_KEY);
const selectedEventTab = computed(() => viewingEventTab.value ? activeEventTab.value : null);
const tab = computed<TimelineTabKey>({
	get: () => selectedEventTab.value ? TIMELINE_EVENT_TAB_KEY : src.value,
	set: (key) => {
		viewingEventTab.value = key === TIMELINE_EVENT_TAB_KEY;
		if (key !== TIMELINE_EVENT_TAB_KEY && key !== src.value) saveSrc(key);
	},
});
const withRenotes = computed<boolean>({
	get: () => store.r.tl.value.filter.withRenotes,
	set: (x) => saveTlFilter('withRenotes', x),
});

const localSocialTLFilterSwitchStore = ref<'withReplies' | 'onlyFiles' | false>(
	store.r.tl.value.filter.withReplies ? 'withReplies' :
	store.r.tl.value.filter.onlyFiles ? 'onlyFiles' :
	false,
);

const withReplies = computed<boolean>({
	get: () => {
		if (!$i) return false;
		if (['local', 'social'].includes(src.value) && localSocialTLFilterSwitchStore.value === 'onlyFiles') {
			return false;
		} else {
			return store.r.tl.value.filter.withReplies;
		}
	},
	set: (x) => saveTlFilter('withReplies', x),
});
const withBots = computed<boolean>({
	// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
	get: () => (store.r.tl.value.filter?.withBots ?? saveTlFilter('withBots', true)),
	set: (x) => saveTlFilter('withBots', x),
});
const onlyFiles = computed<boolean>({
	get: () => {
		if (['local', 'social'].includes(src.value) && localSocialTLFilterSwitchStore.value === 'withReplies') {
			return false;
		} else {
			return store.r.tl.value.filter.onlyFiles;
		}
	},
	set: (x) => saveTlFilter('onlyFiles', x),
});

watch([withReplies, onlyFiles], ([withRepliesTo, onlyFilesTo]) => {
	if (withRepliesTo) {
		localSocialTLFilterSwitchStore.value = 'withReplies';
	} else if (onlyFilesTo) {
		localSocialTLFilterSwitchStore.value = 'onlyFiles';
	} else {
		localSocialTLFilterSwitchStore.value = false;
	}
});

const withSensitive = computed<boolean>({
	get: () => store.r.tl.value.filter.withSensitive,
	set: (x) => saveTlFilter('withSensitive', x),
});

function getTabWithReplies(tabKey: TimelinePageSrc): boolean {
	if (!$i || !isBasicTimeline(tabKey) || !hasWithReplies(tabKey)) return false;
	if ((tabKey === 'local' || tabKey === 'social') && localSocialTLFilterSwitchStore.value === 'onlyFiles') {
		return false;
	}
	return store.r.tl.value.filter.withReplies;
}

function getTabOnlyFiles(tabKey: TimelinePageSrc): boolean {
	if ((tabKey === 'local' || tabKey === 'social') && localSocialTLFilterSwitchStore.value === 'withReplies') {
		return false;
	}
	return store.r.tl.value.filter.onlyFiles;
}

function getTimelineRenderKey(tabKey: TimelinePageSrc): string {
	return `${tabKey}:${withRenotes.value}:${withBots.value}:${getTabWithReplies(tabKey)}:${getTabOnlyFiles(tabKey)}`;
}

function onQueueUpdated(tabKey: string, q: number): void {
	queueByTab[tabKey] = q;
}

function onScrollToTop(): void {
	queueByTab[tab.value] = 0;
	saveScrollTop(tab.value, 0);
	swiperRef.value?.scrollActiveToTop('smooth');
}

async function chooseList(ev: MouseEvent): Promise<void> {
	const lists = await userListsCache.fetch();
	const items: (MenuItem | undefined)[] = [
		...lists.map(list => ({
			type: 'link' as const,
			text: list.name,
			to: `/timeline/list/${list.id}`,
		})),
		(lists.length === 0 ? undefined : { type: 'divider' }),
		{
			type: 'link' as const,
			icon: 'ti ti-pencil',
			text: i18n.ts._header.manage,
			to: '/my/lists',
		},
		{
			icon: 'ti ti-plus',
			text: i18n.ts.createNew,
			action: createList,
		},
	];
	os.popupMenu(items.filter(item => item != null), ev.currentTarget ?? ev.target);
}

async function createList() {
	const { canceled, result: name } = await os.inputText({
		title: i18n.ts.enterListName,
	});
	if (canceled || name === null) return;
	const list = await os.apiWithDialog('users/lists/create', { name: name });
	userListsCache.delete();
	router.push(`/my/lists/${list.id}`);
}

async function chooseAntenna(ev: MouseEvent): Promise<void> {
	const antennas = await antennasCache.fetch();
	const items: (MenuItem | undefined)[] = [
		...antennas.map(antenna => ({
			type: 'link' as const,
			text: antenna.name,
			indicate: antenna.hasUnreadNote,
			to: `/timeline/antenna/${antenna.id}`,
		})),
		(antennas.length === 0 ? undefined : { type: 'divider' }),
		{
			type: 'link' as const,
			icon: 'ti ti-pencil',
			text: i18n.ts._header.manage,
			to: '/my/antennas',
		},
		{
			type: 'link' as const,
			icon: 'ti ti-plus',
			text: i18n.ts.createNew,
			to: '/my/antennas/create',
		},
	];
	os.popupMenu(items.filter(item => item != null), ev.currentTarget ?? ev.target);
}

async function chooseChannel(ev: MouseEvent): Promise<void> {
	const channels = await favoritedChannelsCache.fetch();
	const items: (MenuItem | undefined)[] = [
		...channels.map(channel => {
			const lastReadedAt = miLocalStorage.getItemAsJson(`channelLastReadedAt:${channel.id}`) ?? null;
			const hasUnreadNote = (lastReadedAt && channel.lastNotedAt) ? Date.parse(channel.lastNotedAt) > lastReadedAt : !!(!lastReadedAt && channel.lastNotedAt);

			return {
				type: 'link' as const,
				text: channel.name,
				indicate: hasUnreadNote,
				to: `/channels/${channel.id}`,
			};
		}),
		(channels.length === 0 ? undefined : { type: 'divider' }),
		{
			type: 'link',
			icon: 'ti ti-search',
			text: i18n.ts._header.browse,
			to: '/channels',
		},
		{
			type: 'link',
			icon: 'ti ti-plus',
			text: i18n.ts.createNew,
			to: '/channels/new',
		},
	];
	os.popupMenu(items.filter(item => item != null), ev.currentTarget ?? ev.target);
}

function saveSrc(newSrc: TimelinePageSrc): void {
	const out = deepMerge({ src: newSrc }, store.s.tl);

	if (newSrc.startsWith('userList:')) {
		const id = newSrc.substring('userList:'.length);
		out.userList = prefer.r.pinnedUserLists.value.find(l => l.id === id) ?? null;
	}

	store.set('tl', out);
	if (['local', 'bubble', 'global'].includes(newSrc)) {
		srcWhenNotSignin.value = newSrc as 'local' | 'bubble' | 'global';
	}
}

function saveTlFilter(key: keyof typeof store.s.tl.filter, newValue: boolean) {
	if (key !== 'withReplies' || $i) {
		const out = deepMerge({ filter: { [key]: newValue } }, store.s.tl);
		store.set('tl', out);
	}
}

function closeTutorial(targetTab: BasicTimelineType): void {
	const before = store.s.timelineTutorials;
	before[targetTab] = true;
	store.set('timelineTutorials', before);
}

function switchTlIfNeeded() {
	if (isBasicTimeline(src.value) && !isAvailableBasicTimeline(src.value)) {
		saveSrc(availableBasicTimelines()[0]);
	}
}

const router = useRouter();

const headerActions = computed(() => {
	if (selectedEventTab.value) return [];
	const tmp = [
		{
			icon: 'ti ti-dots',
			text: i18n.ts.options,
			handler: (ev: MouseEvent) => {
				const menuItems: MenuItem[] = [];

				menuItems.push({
					type: 'switch',
					text: i18n.ts.showRenotes,
					ref: withRenotes,
				}, {
					type: 'switch',
					text: i18n.ts.showBots,
					ref: withBots,
				});

				if (isBasicTimeline(src.value) && hasWithReplies(src.value)) {
					menuItems.push({
						type: 'switch',
						text: i18n.ts.showRepliesToOthersInTimeline,
						ref: withReplies,
						disabled: onlyFiles,
					});
				}

				menuItems.push({
					type: 'switch',
					text: i18n.ts.withSensitive,
					ref: withSensitive,
				}, {
					type: 'switch',
					text: i18n.ts.fileAttachedOnly,
					ref: onlyFiles,
					disabled: isBasicTimeline(src.value) && hasWithReplies(src.value) ? withReplies : false,
				});

				os.popupMenu(menuItems, ev.currentTarget ?? ev.target);
			},
		},
	];
	if (deviceKind === 'desktop') {
		tmp.unshift({
			icon: 'ti ti-refresh',
			text: i18n.ts.reload,
			handler: () => {
				const activeKey = tab.value;
				saveScrollTop(activeKey, 0);
				queueByTab[activeKey] = 0;
				swiperRef.value?.scrollActiveToTop('instant');
				void timelineRefs.get(activeKey)?.reloadTimeline();
			},
		});
	}
	return tmp;
});

const eventTabs = computed(() => activeEventTab.value ? [{
	key: TIMELINE_EVENT_TAB_KEY,
	title: i18n.ts._eventTab.defaultTabLabel,
	icon: eventIcon.value,
	iconOnly: true,
}] : []);

const headerTabs = computed(() => [...eventTabs.value, ...(prefer.r.pinnedUserLists.value.map(l => ({
	key: 'list:' + l.id,
	title: l.name,
	icon: 'ti ti-star',
	iconOnly: true,
}))), ...availableBasicTimelines().map(tl => ({
	key: tl,
	title: i18n.ts._timelines[tl],
	icon: basicTimelineIconClass(tl),
	iconOnly: true,
})), {
	icon: 'ph-user-check ph-bold ph-lg',
	title: i18n.ts.following,
	iconOnly: true,
	onClick: () => router.push('/following-feed'),
}, {
	icon: 'ti ti-list',
	title: i18n.ts.lists,
	iconOnly: true,
	onClick: chooseList,
}, {
	icon: 'ti ti-antenna',
	title: i18n.ts.antennas,
	iconOnly: true,
	onClick: chooseAntenna,
}, {
	icon: 'ti ti-device-tv',
	title: i18n.ts.channel,
	iconOnly: true,
	onClick: chooseChannel,
}] as Tab[]);

const headerTabsWhenNotLogin = computed(() => [...eventTabs.value, ...availableBasicTimelines().map(tl => ({
	key: tl,
	title: i18n.ts._timelines[tl],
	icon: basicTimelineIconClass(tl),
	iconOnly: true,
}))] as Tab[]);

const activeHeaderTabs = computed(() => ($i ? headerTabs.value : headerTabsWhenNotLogin.value));
const swipeableTabs = computed(() => activeHeaderTabs.value.filter(
	(t): t is Tab & { key: TimelineTabKey } => Boolean(t.key) && !t.onClick,
));

onMounted(() => {
	switchTlIfNeeded();
});

onActivated(() => {
	switchTlIfNeeded();
});

onDeactivated(() => {
	swipeHint.value = null;
});

onUnmounted(() => {
	swipeHint.value = null;
	timelineRefs.clear();
});

definePage(() => ({
	title: i18n.ts.timeline,
	icon: isBasicTimeline(src.value) ? basicTimelineIconClass(src.value) : 'ti ti-home',
}));
</script>

<style lang="scss" module>
.eventPane {
	height: calc(100cqh - var(--MI-stickyTop, 0px) - var(--MI-stickyBottom, 0px));
}

.new {
	position: sticky;
	top: calc(var(--MI-stickyTop, 0px) + 16px);
	z-index: 1000;
	width: 100%;
	margin: calc(-0.675em - 8px) 0;

	&:first-child {
		margin-top: calc(-0.675em - 8px - var(--MI-margin));
	}
}

.newButton {
	display: block;
	margin: var(--MI-margin) auto 0 auto;
	padding: 8px 16px;
	border-radius: var(--MI-radius-xl);
}

.postForm {
	border-radius: var(--MI-radius);
}

.tl {
	background: var(--MI_THEME-bg);
	border-radius: var(--MI-radius);
	overflow: clip;
}
</style>
