<!--
SPDX-FileCopyrightText: syuilo and misskey-project
SPDX-License-Identifier: AGPL-3.0-only
-->

<template>
<Transition
	:enterActiveClass="prefer.s.animation ? $style.transition_fade_enterActive : ''"
	:leaveActiveClass="prefer.s.animation ? $style.transition_fade_leaveActive : ''"
	:enterFromClass="prefer.s.animation ? $style.transition_fade_enterFrom : ''"
	:leaveToClass="prefer.s.animation ? $style.transition_fade_leaveTo : ''"
	:mode="prefer.s.animation && visibility === 'visible' ? 'out-in' : undefined"
>
	<MkLoading v-if="fetching"/>

	<MkError v-else-if="error" @retry="init()"/>

	<div v-else-if="empty" key="_empty_">
		<slot name="empty"><MkResult type="empty"/></slot>
	</div>

	<div v-else ref="rootEl" class="_gaps">
		<div v-if="pagination.reversed" v-show="more" key="_more_ahead_" :class="$style.moreWrap">
			<div
				v-if="canAutoFetch"
				:key="newestCursorKey"
				v-appear="appearFetchMoreAhead"
				:class="$style.sentinel"
				aria-hidden="true"
			/>
			<MkButton :class="$style.more" :wait="moreFetching" primary rounded @click="onManualFetchMoreAhead">
				<span :class="{ [$style.moreLabelHidden]: moreFetching }">{{ fetchMoreFailed ? i18n.ts.retry : i18n.ts.loadMore }}</span>
				<span v-if="moreFetching" :class="$style.moreSpinner"><MkLoading :em="true" :colored="false"/></span>
			</MkButton>
		</div>
		<slot :items="Array.from(items.values()) as PageItem[]" :fetching="fetching || moreFetching"></slot>
		<div v-if="!pagination.reversed" v-show="more" key="_more_" :class="$style.moreWrap">
			<div
				v-if="canAutoFetch"
				:key="oldestCursorKey"
				v-appear="appearFetchMore"
				:class="$style.sentinel"
				aria-hidden="true"
			/>
			<MkButton :class="$style.more" :wait="moreFetching" primary rounded @click="onManualFetchMore">
				<span :class="{ [$style.moreLabelHidden]: moreFetching }">{{ fetchMoreFailed ? i18n.ts.retry : i18n.ts.loadMore }}</span>
				<span v-if="moreFetching" :class="$style.moreSpinner"><MkLoading :em="true" :colored="false"/></span>
			</MkButton>
		</div>
	</div>
</Transition>
</template>

<script lang="ts">
import { computed, inject, isRef, nextTick, onActivated, onBeforeMount, onBeforeUnmount, onDeactivated, ref, useTemplateRef, watch } from 'vue';
import * as Misskey from 'misskey-js';
import { useDocumentVisibility } from '@@/js/use-document-visibility.js';
import { onScrollTop, isHeadVisible, getBodyScrollHeight, getScrollContainer, onScrollBottom, scrollToBottom, scrollInContainer, isTailVisible } from '@@/js/scroll.js';
import type { ComputedRef, Ref } from 'vue';
import type { MisskeyEntity } from '@/types/date-separated-list.js';
import { misskeyApi } from '@/utility/misskey-api.js';
import { deepEqual } from '@/utility/deep-equal.js';
import { DI } from '@/di.js';
import { i18n } from '@/i18n.js';
import { prefer } from '@/preferences.js';

const SECOND_FETCH_LIMIT = 30;
const TOLERANCE = 16;
const APPEAR_MINIMUM_INTERVAL = 400;

export type Paging<E extends keyof Misskey.Endpoints = keyof Misskey.Endpoints> = {
	endpoint: E;
	limit: number;
	params?: Misskey.Endpoints[E]['req'] | ComputedRef<Misskey.Endpoints[E]['req']>;

	/**
	 * 検索APIのような、ページング不可なエンドポイントを利用する場合
	 * (そのようなAPIをこの関数で使うのは若干矛盾してるけど)
	 */
	noPaging?: boolean;

	/**
	 * items 配列の中身を逆順にする(新しい方が最後)
	 */
	reversed?: boolean;

	offsetMode?: boolean | ComputedRef<boolean>;
};

type MisskeyEntityMap = Map<string, MisskeyEntity>;
type SignatureValue = string | number | boolean | null | SignatureValue[] | { [key: string]: SignatureValue };

function arrayToEntries(entities: MisskeyEntity[]): [string, MisskeyEntity][] {
	return entities.map(en => [en.id, en]);
}

function concatMapWithArray(map: MisskeyEntityMap, entities: MisskeyEntity[]): MisskeyEntityMap {
	return new Map([...map, ...arrayToEntries(entities)]);
}

function normalizeSignatureValue(value: unknown): SignatureValue {
	if (value === null || typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
		return value;
	}
	if (Array.isArray(value)) {
		return value.map(item => (item === undefined ? null : normalizeSignatureValue(item)));
	}
	if (value instanceof Map) {
		const out: { [key: string]: SignatureValue } = {};
		for (const [k, v] of value.entries()) {
			if (v !== undefined) out[String(k)] = normalizeSignatureValue(v);
		}
		return out;
	}
	if (typeof value === 'object') {
		const out: { [key: string]: SignatureValue } = {};
		for (const [k, v] of Object.entries(value)) {
			if (v !== undefined) out[k] = normalizeSignatureValue(v);
		}
		return out;
	}
	return String(value);
}

</script>
<script lang="ts" setup generic="E extends keyof Misskey.Endpoints">
import MkButton from '@/components/MkButton.vue';

const props = withDefaults(defineProps<{
	pagination: Paging & { endpoint: E };
	disableAutoLoad?: boolean;
	displayLimit?: number;
}>(), {
	displayLimit: 60,
});

type PageItem = Misskey.Endpoints[E]['res'] extends (infer T)[] ? T : MisskeyEntity;
defineSlots<{
	default(props: { items: PageItem[]; fetching: boolean }): unknown;
	empty(): unknown;
}>();

const emit = defineEmits<{
	(ev: 'queue', count: number): void;
	(ev: 'status', error: boolean): void;
	(ev: 'init'): void;
}>();

const rootEl = useTemplateRef('rootEl');
const panelVisible = inject(DI.timelinePanelVisible, null);
const isPanelVisible = computed(() => panelVisible == null || panelVisible.value);

const backed = ref(false);
const scrollRemove = ref<(() => void) | null>(null);
const items = ref<MisskeyEntityMap>(new Map());
const queue = ref<MisskeyEntityMap>(new Map());
const fetching = ref(true);
const moreFetching = ref(false);
const fetchMoreFailed = ref(false);
const more = ref(false);
const preventAppearFetchMore = ref(false);
const preventAppearFetchMoreTimer = ref<number | null>(null);
const reversedAutoHold = ref(false);
let reversedToBottomTimer: number | null = null;
let reversedHoldTimer: number | null = null;
const isBackTop = ref(false);
let lastKnownAtHead = true;
let detachHeadScrollTracker: (() => void) | null = null;
const empty = computed(() => items.value.size === 0);
const error = ref(false);
const {
	enableInfiniteScroll,
} = prefer.r;

let requestGeneration = 0;
let requestController: AbortController | null = null;
let pendingInitItems: MisskeyEntity[] = [];
let lastPaginationSignature: SignatureValue | null = null;

const scrollableElement = computed(() => rootEl.value ? getScrollContainer(rootEl.value) : null);

function getOldestId(): string | undefined {
	let oldest: string | undefined;
	for (const id of items.value.keys()) {
		if (oldest === undefined || id < oldest) oldest = id;
	}
	return oldest;
}

function getNewestId(): string | undefined {
	let newest: string | undefined;
	for (const id of items.value.keys()) {
		if (newest === undefined || id > newest) newest = id;
	}
	return newest;
}

const oldestCursorKey = computed(() => `${getOldestId() ?? ''}:${items.value.size}`);
const newestCursorKey = computed(() => `${getNewestId() ?? ''}:${items.value.size}`);
const canAutoFetch = computed(() => (
	enableInfiniteScroll.value
	&& !props.disableAutoLoad
	&& isPanelVisible.value
	&& more.value
	&& !fetching.value
	&& !moreFetching.value
	&& !fetchMoreFailed.value
	&& !preventAppearFetchMore.value
	&& !(props.pagination.reversed && reversedAutoHold.value)
));

const visibility = useDocumentVisibility();

let isPausingUpdate = false;
let timerForSetPause: number | null = null;
const BACKGROUND_PAUSE_WAIT_SEC = 10;

const scrollObserver = ref<IntersectionObserver>();

watch([() => props.pagination.reversed, scrollableElement], () => {
	if (scrollObserver.value) scrollObserver.value.disconnect();
	if (typeof IntersectionObserver !== 'function') return;

	scrollObserver.value = new IntersectionObserver(entries => {
		if (entries.length > 0) backed.value = entries[0].isIntersecting;
	}, {
		root: scrollableElement.value,
		rootMargin: props.pagination.reversed ? '-100% 0px 100% 0px' : '100% 0px -100% 0px',
		threshold: 0.01,
	});
}, { immediate: true });

function updateLastKnownHead(): void {
	if (!rootEl.value || !rootEl.value.isConnected) return;
	lastKnownAtHead = (props.pagination.reversed ? isTailVisible : isHeadVisible)(rootEl.value, TOLERANCE);
}

function bindHeadScrollTracker(): void {
	detachHeadScrollTracker?.();
	detachHeadScrollTracker = null;
	if (!rootEl.value || !rootEl.value.isConnected) return;
	updateLastKnownHead();
	const target = getScrollContainer(rootEl.value) ?? window;
	target.addEventListener('scroll', updateLastKnownHead, { passive: true });
	detachHeadScrollTracker = () => {
		target.removeEventListener('scroll', updateLastKnownHead);
	};
}

watch([rootEl, () => props.pagination.reversed], () => {
	scrollObserver.value?.disconnect();
	nextTick(() => {
		if (rootEl.value) {
			scrollObserver.value?.observe(rootEl.value);
			bindHeadScrollTracker();
		} else {
			detachHeadScrollTracker?.();
			detachHeadScrollTracker = null;
		}
	});
});

watch([backed, rootEl], () => {
	if (!backed.value) {
		if (!rootEl.value) return;

		scrollRemove.value = props.pagination.reversed
			? onScrollBottom(rootEl.value, executeQueue, TOLERANCE)
			: onScrollTop(rootEl.value, (topVisible) => { if (topVisible) executeQueue(); }, TOLERANCE);
	} else {
		if (scrollRemove.value) scrollRemove.value();
		scrollRemove.value = null;
	}
});

function getActualValue<T>(input: T | Ref<T> | undefined, defaultValue: T) : T {
	if (!input) return defaultValue;
	if (isRef(input)) return input.value;
	return input;
}

function buildPaginationSignature(): SignatureValue {
	return normalizeSignatureValue({
		endpoint: props.pagination.endpoint,
		params: getActualValue<Paging['params']>(props.pagination.params, {}) ?? {},
	});
}

watch(() => [props.pagination.endpoint, props.pagination.params], () => {
	const nextSignature = buildPaginationSignature();
	if (lastPaginationSignature !== null && deepEqual(nextSignature, lastPaginationSignature)) {
		return;
	}
	void init();
}, { deep: true });

watch(queue, (a, b) => {
	if (a.size === 0 && b.size === 0) return;
	emit('queue', queue.value.size);
}, { deep: true });

watch(error, (n, o) => {
	if (n === o) return;
	emit('status', n);
});

function clearAppearCooldown(): void {
	if (preventAppearFetchMoreTimer.value != null) {
		window.clearTimeout(preventAppearFetchMoreTimer.value);
		preventAppearFetchMoreTimer.value = null;
	}
	preventAppearFetchMore.value = false;
}

function clearReversedHoldTimers(): void {
	if (reversedToBottomTimer != null) {
		window.clearTimeout(reversedToBottomTimer);
		reversedToBottomTimer = null;
	}
	if (reversedHoldTimer != null) {
		window.clearTimeout(reversedHoldTimer);
		reversedHoldTimer = null;
	}
}

async function init(): Promise<void> {
	lastPaginationSignature = buildPaginationSignature();
	const generation = ++requestGeneration;
	requestController?.abort();
	const controller = new AbortController();
	requestController = controller;

	clearAppearCooldown();
	clearReversedHoldTimers();
	reversedAutoHold.value = Boolean(props.pagination.reversed);
	pendingInitItems = [];
	items.value = new Map();
	queue.value = new Map();
	moreFetching.value = false;
	fetchMoreFailed.value = false;
	more.value = false;
	error.value = false;
	lastKnownAtHead = true;
	fetching.value = true;

	const params = getActualValue<Paging['params']>(props.pagination.params, {});
	await misskeyApi<MisskeyEntity[]>(props.pagination.endpoint, {
		...params,
		limit: props.pagination.limit || 10,
		allowPartial: true,
	}, undefined, controller.signal).then(res => {
		if (generation !== requestGeneration) return;

		for (let i = 0; i < res.length; i++) {
			const item = res[i];
			if (i === 3) item._shouldInsertAd_ = true;
		}

		const fetchedIds = new Set(res.map(item => item.id));
		let oldestFetchedId: string | undefined;
		for (const item of res) {
			if (oldestFetchedId === undefined || item.id < oldestFetchedId) {
				oldestFetchedId = item.id;
			}
		}
		const liveBuffered = pendingInitItems.filter(item => (
			!fetchedIds.has(item.id)
			&& (props.pagination.reversed || oldestFetchedId === undefined || item.id > oldestFetchedId)
		));
		pendingInitItems = [];

		items.value = new Map([...arrayToEntries(liveBuffered), ...arrayToEntries(res)]);
		more.value = !(res.length === 0 || props.pagination.noPaging);
		error.value = false;
		fetching.value = false;

		emit('init');

		if (props.pagination.reversed) {
			nextTick(() => {
				if (generation !== requestGeneration) return;
				reversedToBottomTimer = window.setTimeout(() => {
					reversedToBottomTimer = null;
					if (generation === requestGeneration && rootEl.value) toBottom();
				}, 800);
				reversedHoldTimer = window.setTimeout(() => {
					reversedHoldTimer = null;
					if (generation === requestGeneration) reversedAutoHold.value = false;
				}, 2000);
			});
		}
	}, () => {
		if (generation !== requestGeneration) return;
		pendingInitItems = [];
		reversedAutoHold.value = false;
		error.value = true;
		fetching.value = false;
	});
}

const reload = (): Promise<void> => {
	return init();
};

const fetchMore = async (): Promise<void> => {
	if (!more.value || fetching.value || moreFetching.value || items.value.size === 0) return;
	const generation = requestGeneration;
	const controller = requestController ?? (requestController = new AbortController());
	const params = getActualValue<Paging['params']>(props.pagination.params, {});
	const offsetMode = getActualValue(props.pagination.offsetMode, false);
	const prevSize = items.value.size;
	const untilId = offsetMode ? undefined : getOldestId();
	if (!offsetMode && untilId === undefined) return;

	moreFetching.value = true;
	await misskeyApi<MisskeyEntity[]>(props.pagination.endpoint, {
		...params,
		limit: SECOND_FETCH_LIMIT,
		...(offsetMode ? {
			offset: prevSize,
		} : {
			untilId,
		}),
	}, undefined, controller.signal).then(async res => {
		if (generation !== requestGeneration) return;

		for (let i = 0; i < res.length; i++) {
			const item = res[i];
			if (i === 10) item._shouldInsertAd_ = true;
		}

		const reverseConcat = (_res: typeof res) => {
			const oldHeight = scrollableElement.value ? scrollableElement.value.scrollHeight : getBodyScrollHeight();
			const oldScroll = scrollableElement.value ? scrollableElement.value.scrollTop : window.scrollY;

			items.value = concatMapWithArray(items.value, _res);

			return nextTick(() => {
				if (scrollableElement.value) {
					scrollInContainer(scrollableElement.value, { top: oldScroll + (scrollableElement.value.scrollHeight - oldHeight), behavior: 'instant' });
				} else {
					window.scroll({ top: oldScroll + (getBodyScrollHeight() - oldHeight), behavior: 'instant' });
				}

				return nextTick();
			});
		};

		if (props.pagination.reversed) {
			await reverseConcat(res);
		} else {
			items.value = concatMapWithArray(items.value, res);
		}

		if (generation !== requestGeneration) return;

		const advanced = offsetMode || untilId == null
			? items.value.size > prevSize
			: res.some(item => item.id < untilId);
		fetchMoreFailed.value = res.length > 0 && !advanced;
		more.value = res.length > 0 && !props.pagination.noPaging;
		moreFetching.value = false;
		fetchMoreAppearTimeout();
	}, () => {
		if (generation !== requestGeneration) return;
		fetchMoreFailed.value = true;
		moreFetching.value = false;
	});
};

const fetchMoreAhead = async (): Promise<void> => {
	if (!more.value || fetching.value || moreFetching.value || items.value.size === 0) return;
	const generation = requestGeneration;
	const controller = requestController ?? (requestController = new AbortController());
	const params = getActualValue<Paging['params']>(props.pagination.params, {});
	const offsetMode = getActualValue(props.pagination.offsetMode, false);
	const prevSize = items.value.size;
	const sinceId = offsetMode ? undefined : getNewestId();
	if (!offsetMode && sinceId === undefined) return;

	moreFetching.value = true;
	await misskeyApi<MisskeyEntity[]>(props.pagination.endpoint, {
		...params,
		limit: SECOND_FETCH_LIMIT,
		...(offsetMode ? {
			offset: prevSize,
		} : {
			sinceId,
		}),
	}, undefined, controller.signal).then(res => {
		if (generation !== requestGeneration) return;
		items.value = concatMapWithArray(items.value, res);
		const advanced = offsetMode || sinceId == null
			? items.value.size > prevSize
			: res.some(item => item.id > sinceId);
		fetchMoreFailed.value = res.length > 0 && !advanced;
		more.value = res.length > 0 && !props.pagination.noPaging;
		moreFetching.value = false;
		fetchMoreAppearTimeout();
	}, () => {
		if (generation !== requestGeneration) return;
		fetchMoreFailed.value = true;
		moreFetching.value = false;
	});
};

function onManualFetchMore(): Promise<void> {
	fetchMoreFailed.value = false;
	return fetchMore();
}

function onManualFetchMoreAhead(): Promise<void> {
	fetchMoreFailed.value = false;
	return fetchMoreAhead();
}

const fetchMoreApperTimeoutFn = (): void => {
	preventAppearFetchMore.value = false;
	preventAppearFetchMoreTimer.value = null;
};
const fetchMoreAppearTimeout = (): void => {
	clearAppearCooldown();
	preventAppearFetchMore.value = true;
	preventAppearFetchMoreTimer.value = window.setTimeout(fetchMoreApperTimeoutFn, APPEAR_MINIMUM_INTERVAL);
};

const appearFetchMore = async (): Promise<void> => {
	if (!canAutoFetch.value) return;
	await fetchMore();
};

const appearFetchMoreAhead = async (): Promise<void> => {
	if (!canAutoFetch.value) return;
	await fetchMoreAhead();
};

const isHead = (): boolean => {
	if (isBackTop.value) return true;
	if (!rootEl.value || !rootEl.value.isConnected) return lastKnownAtHead;
	return (props.pagination.reversed ? isTailVisible : isHeadVisible)(rootEl.value, TOLERANCE);
};

watch(visibility, () => {
	if (visibility.value === 'hidden') {
		timerForSetPause = window.setTimeout(() => {
			isPausingUpdate = true;
			timerForSetPause = null;
		},
		BACKGROUND_PAUSE_WAIT_SEC * 1000);
	} else { // 'visible'
		if (timerForSetPause) {
			window.clearTimeout(timerForSetPause);
			timerForSetPause = null;
		} else {
			isPausingUpdate = false;
			if (isHead()) {
				executeQueue();
			}
		}
	}
});

function prepend(item: MisskeyEntity): void {
	if (fetching.value) {
		if (!pendingInitItems.some(existing => existing.id === item.id)) {
			pendingInitItems = [item, ...pendingInitItems];
		}
		return;
	}
	if (error.value) return;
	if (items.value.has(item.id) || queue.value.has(item.id)) return;

	if (items.value.size === 0) {
		items.value = new Map([[item.id, item]]);
		return;
	}

	if (_DEV_) console.debug(isHead(), isPausingUpdate);

	if (isHead() && !isPausingUpdate) unshiftItems([item]);
	else prependQueue(item);
}

function unshiftItems(newItems: MisskeyEntity[]) {
	if (newItems.length === 0) return;
	const prevLength = items.value.size;
	const cap = Math.max(props.displayLimit, newItems.length);
	items.value = new Map([...arrayToEntries(newItems), ...items.value].slice(0, newItems.length + cap));
	if (items.value.size < prevLength && !props.pagination.noPaging) more.value = true;
}

function executeQueue() {
	if (queue.value.size === 0) return;
	unshiftItems(Array.from(queue.value.values()));
	queue.value = new Map();
}

function prependQueue(newItem: MisskeyEntity) {
	queue.value = new Map([[newItem.id, newItem], ...queue.value] as [string, MisskeyEntity][]);
}

const appendItem = (item: MisskeyEntity): void => {
	items.value.set(item.id, item);
};

const removeItem = (id: string) => {
	items.value.delete(id);
	queue.value.delete(id);
};

const updateItem = (id: MisskeyEntity['id'], replacer: (old: MisskeyEntity) => MisskeyEntity): void => {
	const item = items.value.get(id);
	if (item) items.value.set(id, replacer(item));

	const queueItem = queue.value.get(id);
	if (queueItem) queue.value.set(id, replacer(queueItem));
};

onActivated(() => {
	isBackTop.value = false;
	nextTick(() => {
		bindHeadScrollTracker();
	});
});

onDeactivated(() => {
	updateLastKnownHead();
	detachHeadScrollTracker?.();
	detachHeadScrollTracker = null;
	isBackTop.value = lastKnownAtHead;
});

function toBottom() {
	if (rootEl.value) scrollToBottom(rootEl.value);
}

onBeforeMount(() => {
	void init();
});

onBeforeUnmount(() => {
	requestGeneration += 1;
	requestController?.abort();
	requestController = null;
	if (timerForSetPause) {
		window.clearTimeout(timerForSetPause);
		timerForSetPause = null;
	}
	clearAppearCooldown();
	clearReversedHoldTimers();
	detachHeadScrollTracker?.();
	detachHeadScrollTracker = null;
	if (scrollRemove.value) {
		scrollRemove.value();
		scrollRemove.value = null;
	}
	scrollObserver.value?.disconnect();
});

defineExpose({
	items,
	queue,
	backed: backed.value,
	more,
	reload,
	prepend,
	append: appendItem,
	removeItem,
	updateItem,
});
</script>

<style lang="scss" module>
.transition_fade_enterActive,
.transition_fade_leaveActive {
	transition: opacity 0.125s ease;
}
.transition_fade_enterFrom,
.transition_fade_leaveTo {
	opacity: 0;
}

.moreWrap {
	position: relative;
}

.sentinel {
	width: 100%;
	height: 0;
	pointer-events: none;
	overflow-anchor: none;
}

.more {
	position: relative;
	margin-left: auto;
	margin-right: auto;
}

.moreLabelHidden {
	visibility: hidden;
}

.moreSpinner {
	position: absolute;
	inset: 0;
	display: flex;
	align-items: center;
	justify-content: center;
	pointer-events: none;
}
</style>
