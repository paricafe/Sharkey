<!--
SPDX-FileCopyrightText: syuilo and misskey-project
SPDX-License-Identifier: AGPL-3.0-only
-->

<template>
<div class="omfetrab" :class="['s' + size, 'w' + width, 'h' + height, { asDrawer, asWindow }]" :style="{ maxHeight: maxHeight ? maxHeight + 'px' : undefined }">
	<input
		ref="searchEl"
		:value="q"
		class="search"
		data-prevent-emoji-insert
		:class="{ filled: q != null && q != '' }"
		:placeholder="i18n.ts.search"
		type="search"
		autocapitalize="off"
		@input="input()"
		@paste.stop="paste"
		@keydown="onKeydown"
	>
	<!-- FirefoxのTabフォーカスが想定外の挙動となるためtabindex="-1"を追加 https://github.com/misskey-dev/misskey/issues/10744 -->
	<div ref="emojisEl" class="emojis" tabindex="-1">
		<section class="result">
			<div v-if="searchResultCustom.length > 0" class="body">
				<button
					v-for="emoji in searchResultCustom"
					:key="emoji.name"
					class="_button item"
					:disabled="!canReact(emoji)"
					:title="emoji.name"
					tabindex="0"
					@click="chosen(emoji, $event)"
				>
					<MkCustomEmoji class="emoji" :name="emoji.name" :fallbackToImage="true"/>
				</button>
			</div>
			<div v-if="searchResultUnicode.length > 0" class="body">
				<button
					v-for="emoji in searchResultUnicode"
					:key="emoji.name"
					class="_button item"
					:title="emoji.name"
					tabindex="0"
					@click="chosen(emoji, $event)"
				>
					<MkEmoji class="emoji" :emoji="emoji.char"/>
				</button>
			</div>
		</section>

		<div v-if="tab === 'index'" class="group index">
			<section v-if="showPinned && (pinned && pinned.length > 0)">
				<div class="body">
					<button
						v-for="emoji in pinnedEmojisDef"
						:key="getKey(emoji)"
						:data-emoji="getKey(emoji)"
						class="_button item"
						:disabled="!canReact(emoji)"
						tabindex="0"
						@pointerenter="computeButtonTitle"
						@click="chosen(emoji, $event)"
					>
						<MkCustomEmoji v-if="!emoji.hasOwnProperty('char')" class="emoji" :name="getKey(emoji)" :normal="true"/>
						<MkEmoji v-else class="emoji" :emoji="getKey(emoji)" :normal="true"/>
					</button>
				</div>
			</section>

			<section v-if="emojiPickerShowRandom && randomEmojis.length > 0" class="random-section" :aria-label="i18n.ts._emojiPalette.showRandomEmojis">
				<div class="random-shell">
					<div class="random-anchor" aria-hidden="true">
						<i class="ti ti-dice-5"></i>
					</div>
					<div class="random-track-wrap">
						<button
							type="button"
							class="_button random-step prev"
							:class="{ visible: randomCanScrollPrev }"
							:tabindex="randomCanScrollPrev ? 0 : -1"
							:aria-label="i18n.ts.goBack"
							@click="scrollRandomTrack(-1)"
						>
							<i class="ti ti-chevron-left"></i>
						</button>
						<div
							ref="randomTrackEl"
							class="random-track"
							:style="{ '--fade-left': `${randomFadeLeft}px` }"
							@scroll.passive="onRandomTrackScroll"
							@wheel="onRandomTrackWheel"
						>
							<button
								v-for="(entry, idx) in randomEmojis"
								:key="entry.seq"
								type="button"
								class="_button random-item"
								:disabled="!canReact(entry.emoji)"
								:data-emoji="getKey(entry.emoji)"
								@pointerenter="computeButtonTitle"
								@focus="onRandomItemFocus(idx)"
								@click="chosen(entry.emoji, $event)"
							>
								<MkCustomEmoji
									v-if="!('char' in entry.emoji)"
									class="emoji"
									:name="getKey(entry.emoji)"
									:url="entry.emoji.url"
									:normal="true"
									:eager="true"
									:fetchPriority="idx >= RANDOM_VISIBLE_PRIORITY_COUNT ? 'low' : undefined"
								/>
								<MkEmoji
									v-else
									class="emoji"
									:emoji="getKey(entry.emoji)"
									:normal="true"
									:eager="true"
									:fetchPriority="idx >= RANDOM_VISIBLE_PRIORITY_COUNT ? 'low' : undefined"
								/>
							</button>
						</div>
						<button
							type="button"
							class="_button random-step next visible"
							:aria-label="i18n.ts.more"
							@click="scrollRandomTrack(1)"
						>
							<i class="ti ti-chevron-right"></i>
						</button>
					</div>
				</div>
			</section>

			<section>
				<header class="_acrylic"><i class="ti ti-clock ti-fw"></i> {{ i18n.ts.recentUsed }}</header>
				<div class="body">
					<button
						v-for="emoji in recentlyUsedEmojisDef"
						:key="getKey(emoji)"
						class="_button item"
						:disabled="!canReact(emoji)"
						:data-emoji="getKey(emoji)"
						@pointerenter="computeButtonTitle"
						@click="chosen(emoji, $event)"
					>
						<MkCustomEmoji v-if="!emoji.hasOwnProperty('char')" class="emoji" :name="getKey(emoji)" :normal="true"/>
						<MkEmoji v-else class="emoji" :emoji="getKey(emoji)" :normal="true"/>
					</button>
				</div>
			</section>
		</div>
		<div v-once class="group">
			<header class="_acrylic">{{ i18n.ts.customEmojis }}</header>
			<XSection
				v-for="child in customEmojiFolderRoot.children"
				:key="`custom:${child.value}`"
				:initialShown="false"
				:emojis="computed(() => customEmojis.filter(e => filterCategory(e, child.value)).map(e => `:${e.name}:`))"
				:disabledEmojis="computed(() => customEmojis.filter(e => filterCategory(e, child.value)).filter(e => !canReact(e)).map(e => `:${e.name}:`))"
				:hasChildSection="child.children.length !== 0"
				:customEmojiTree="child.children"
				@chosen="chosen"
			>
				{{ child.value || i18n.ts.other }}
			</XSection>
		</div>
		<div v-once class="group">
			<header class="_acrylic">{{ i18n.ts.emoji }}</header>
			<XSection v-for="category in categories" :key="category" :emojis="emojiCharByCategory.get(category) ?? []" :hasChildSection="false" @chosen="chosen">{{ category }}</XSection>
		</div>
	</div>
	<div class="tabs">
		<button class="_button tab" :class="{ active: tab === 'index' }" @click="tab = 'index'"><i class="ti ti-asterisk ti-fw"></i></button>
		<button class="_button tab" :class="{ active: tab === 'custom' }" @click="tab = 'custom'"><i class="ti ti-mood-happy ti-fw"></i></button>
		<button class="_button tab" :class="{ active: tab === 'unicode' }" @click="tab = 'unicode'"><i class="ti ti-leaf ti-fw"></i></button>
		<button class="_button tab" :class="{ active: tab === 'tags' }" @click="tab = 'tags'"><i class="ti ti-hash ti-fw"></i></button>
	</div>
</div>
</template>

<script lang="ts" setup>
import { ref, shallowRef, useTemplateRef, computed, watch, onMounted, onUnmounted } from 'vue';
import * as Misskey from 'misskey-js';
import {
	emojilist,
	emojiCharByCategory,
	unicodeEmojiCategories as categories,
	getEmojiName,
	getUnicodeEmoji,
} from '@@/js/emojilist.js';
import type {
	UnicodeEmojiDef,
	CustomEmojiFolderTree,
} from '@@/js/emojilist.js';
import XSection from '@/components/MkEmojiPicker.section.vue';
import MkRippleEffect from '@/components/MkRippleEffect.vue';
import * as os from '@/os.js';
import { isTouchUsing } from '@/utility/touch.js';
import { deviceKind } from '@/utility/device-kind.js';
import { i18n } from '@/i18n.js';
import { store } from '@/store.js';
import { customEmojiCategories, customEmojis, customEmojisMap, ensureCustomEmojisCatalog } from '@/custom-emojis.js';
import { $i } from '@/i.js';
import { checkReactionPermissions } from '@/utility/check-reaction-permissions.js';
import { prefer } from '@/preferences.js';
import { buildRandomEmojiPool, createRandomEmojiDeck } from '@/utility/random-emoji-deck.js';
import type { RandomEmojiEntry, RandomPickerEmoji } from '@/utility/random-emoji-deck.js';
import type { StagingEmojiDeck } from '@@/js/random-emoji-staging.js';
import {
	acquireClassicInitialRandomBatch,
	ensureClassicPickerSessionOpen,
	getClassicEmojiListVersion,
	notifyClassicPickerClosed,
} from '@/utility/emoji-warmup.js';

const props = withDefaults(defineProps<{
	showPinned?: boolean;
	pinnedEmojis?: string[];
	maxHeight?: number;
	asDrawer?: boolean;
	asWindow?: boolean;
	asReactionPicker?: boolean;
	targetNote?: Misskey.entities.Note;
	active?: boolean;
}>(), {
	showPinned: true,
	pinnedEmojis: undefined,
	maxHeight: undefined,
	targetNote: undefined,
	active: true,
});

const emit = defineEmits<{
	(ev: 'chosen', v: string): void;
	(ev: 'esc'): void;
}>();

const searchEl = useTemplateRef('searchEl');
const emojisEl = useTemplateRef('emojisEl');
const randomTrackEl = useTemplateRef('randomTrackEl');

const {
	emojiPickerScale,
	emojiPickerWidth,
	emojiPickerHeight,
	emojiPickerShowRandom,
} = prefer.r;

const APPEND_RANDOM_BATCH = 24;
const MAX_RANDOM_APPEND_BATCH = 48;
const RANDOM_VISIBLE_PRIORITY_COUNT = 8;
const RANDOM_LOOKAHEAD_MIN_PX = 720;
const RANDOM_LOOKAHEAD_VIEWPORTS = 2.75;
const MAX_RANDOM_SESSION_ITEMS = 1200;

let randomDeck: StagingEmojiDeck<RandomPickerEmoji> = createRandomEmojiDeck();
const randomEmojis = shallowRef<RandomEmojiEntry[]>([]);
const randomFadeLeft = ref(0);
const randomCanScrollPrev = ref(false);
let randomScrollRaf: number | null = null;
let randomUsingCustomPool = false;
let localSessionToken: number | null = null;

const recentlyUsedEmojis = store.r.recentlyUsedEmojis;

const recentlyUsedEmojisDef = computed(() => {
	return recentlyUsedEmojis.value.map(getDef).filter(x => x != null);
});
const pinnedEmojisDef = computed(() => {
	return pinned.value?.map(getDef).filter(x => x != null);
});

const pinned = computed(() => props.pinnedEmojis);
const size = computed(() => emojiPickerScale.value);
const width = computed(() => emojiPickerWidth.value);
const height = computed(() => emojiPickerHeight.value);
const q = ref<string>('');
const searchResultCustom = ref<Misskey.entities.EmojiSimple[]>([]);
const searchResultUnicode = ref<UnicodeEmojiDef[]>([]);
const tab = ref<'index' | 'custom' | 'unicode' | 'tags'>('index');

const customEmojiFolderRoot = computed<CustomEmojiFolderTree>(() => {
	const root = { value: '', category: '', children: [] };

	function parseAndMergeCategories(category: string): CustomEmojiFolderTree {
		const parts = category.split('/').map(p => p.trim());
		let currentNode: CustomEmojiFolderTree = root;

		const currentPath = [] as string[];
		for (const part of parts) {
			currentPath.push(part);
			let existingNode = currentNode.children.find((node) => node.value === part);

			if (!existingNode) {
				const newNode: CustomEmojiFolderTree = { value: part, category: currentPath.join("/"), children: [] };
				currentNode.children.push(newNode);
				existingNode = newNode;
			}

			currentNode = existingNode;
		}

		return currentNode;
	}

	customEmojiCategories.value.forEach(ec => {
		if (ec !== null) {
			parseAndMergeCategories(ec);
		}
	});

	parseAndMergeCategories('');

	return root;
});

watch(q, () => {
	if (emojisEl.value) emojisEl.value.scrollTop = 0;

	const query = q.value.trim();

	if (query === '') {
		searchResultCustom.value = [];
		searchResultUnicode.value = [];
		return;
	}

	const newQ = query.replace(/:/g, '').normalize('NFC').toLowerCase();

	const searchCustom = () => {
		const max = 100;
		const emojis = customEmojis.value;
		const matches = new Set<Misskey.entities.EmojiSimple>();

		const exactMatch = emojis.find(emoji => emoji.name === newQ);
		if (exactMatch) matches.add(exactMatch);

		if (newQ.includes(' ')) { // AND検索
			const keywords = newQ.split(' ');

			// 名前にキーワードが含まれている
			for (const emoji of emojis) {
				if (keywords.every(keyword => emoji.name.toLowerCase().includes(keyword))) {
					matches.add(emoji);
					if (matches.size >= max) break;
				}
			}
			if (matches.size >= max) return matches;

			// 名前またはエイリアスにキーワードが含まれている
			for (const emoji of emojis) {
				if (keywords.every(keyword => emoji.name.toLowerCase().includes(keyword) || emoji.aliases.some(alias => alias.toLowerCase().includes(keyword)))) {
					matches.add(emoji);
					if (matches.size >= max) break;
				}
			}
		} else {
			if (customEmojisMap.has(newQ)) {
				matches.add(customEmojisMap.get(newQ)!);
			}
			if (matches.size >= max) return matches;

			for (const emoji of emojis) {
				if (emoji.aliases.some(alias => alias.toLowerCase() === newQ)) {
					matches.add(emoji);
					if (matches.size >= max) break;
				}
			}
			if (matches.size >= max) return matches;

			for (const emoji of emojis) {
				if (emoji.name.toLowerCase().startsWith(newQ)) {
					matches.add(emoji);
					if (matches.size >= max) break;
				}
			}
			if (matches.size >= max) return matches;

			for (const emoji of emojis) {
				if (emoji.aliases.some(alias => alias.toLowerCase().startsWith(newQ))) {
					matches.add(emoji);
					if (matches.size >= max) break;
				}
			}
			if (matches.size >= max) return matches;

			for (const emoji of emojis) {
				if (emoji.name.toLowerCase().includes(newQ)) {
					matches.add(emoji);
					if (matches.size >= max) break;
				}
			}
			if (matches.size >= max) return matches;

			for (const emoji of emojis) {
				if (emoji.aliases.some(alias => alias.toLowerCase().includes(newQ))) {
					matches.add(emoji);
					if (matches.size >= max) break;
				}
			}
		}

		return matches;
	};

	const searchUnicode = () => {
		const max = 100;
		const emojis = emojilist;
		const matches = new Set<UnicodeEmojiDef>();

		const exactMatch = emojis.find(emoji => emoji.name === newQ);
		if (exactMatch) matches.add(exactMatch);

		if (newQ.includes(' ')) { // AND検索
			const keywords = newQ.split(' ');

			for (const emoji of emojis) {
				if (keywords.every(keyword => emoji.name.includes(keyword))) {
					matches.add(emoji);
					if (matches.size >= max) break;
				}
			}
			if (matches.size >= max) return matches;

			for (const index of Object.values(store.s.additionalUnicodeEmojiIndexes)) {
				for (const emoji of emojis) {
					if (keywords.every(keyword => index[emoji.char].some(k => k.includes(keyword)))) {
						matches.add(emoji);
						if (matches.size >= max) break;
					}
				}
			}
		} else {
			for (const emoji of emojis) {
				if (emoji.name.startsWith(newQ)) {
					matches.add(emoji);
					if (matches.size >= max) break;
				}
			}
			if (matches.size >= max) return matches;

			for (const index of Object.values(store.s.additionalUnicodeEmojiIndexes)) {
				for (const emoji of emojis) {
					if (index[emoji.char].some(k => k.startsWith(newQ))) {
						matches.add(emoji);
						if (matches.size >= max) break;
					}
				}
			}

			for (const emoji of emojis) {
				if (emoji.name.includes(newQ)) {
					matches.add(emoji);
					if (matches.size >= max) break;
				}
			}
			if (matches.size >= max) return matches;

			for (const index of Object.values(store.s.additionalUnicodeEmojiIndexes)) {
				for (const emoji of emojis) {
					if (index[emoji.char].some(k => k.includes(newQ))) {
						matches.add(emoji);
						if (matches.size >= max) break;
					}
				}
			}
		}

		return matches;
	};

	searchResultCustom.value = Array.from(searchCustom());
	searchResultUnicode.value = Array.from(searchUnicode());
});

function canReact(emoji: Misskey.entities.EmojiSimple | UnicodeEmojiDef | string): boolean {
	return !props.targetNote || checkReactionPermissions($i!, props.targetNote, emoji);
}

function filterCategory(emoji: Misskey.entities.EmojiSimple, category: string): boolean {
	return category === '' ? (emoji.category === 'null' || !emoji.category) : emoji.category === category;
}

function focus() {
	if (!['smartphone', 'tablet'].includes(deviceKind) && !isTouchUsing) {
		searchEl.value?.focus({
			preventScroll: true,
		});
	}
}

function resetRandomEmojis(force = false) {
	if (!force && !props.active) return;
	if (randomScrollRaf != null) {
		window.cancelAnimationFrame(randomScrollRaf);
		randomScrollRaf = null;
	}
	randomFadeLeft.value = 0;
	randomCanScrollPrev.value = false;
	if (randomTrackEl.value) {
		randomTrackEl.value.scrollLeft = 0;
	}
	if (!emojiPickerShowRandom.value) {
		const emptyResult = acquireClassicInitialRandomBatch<RandomPickerEmoji>({
			showRandom: false,
			targetNoteId: props.targetNote?.id ?? null,
			poolVersion: String(getClassicEmojiListVersion(customEmojis.value)),
			fullPool: [],
			isUnicodeItem: (emoji) => 'char' in emoji,
			createDeck: (items) => createRandomEmojiDeck(items),
		});
		randomDeck = emptyResult.deck;
		randomEmojis.value = [];
		randomUsingCustomPool = false;
		return;
	}
	const pool = buildRandomEmojiPool({
		customEmojis: customEmojis.value,
		unicodeEmojis: emojilist,
		mutingEmojis: [],
		canReact,
	});
	const batch = acquireClassicInitialRandomBatch<RandomPickerEmoji>({
		showRandom: true,
		targetNoteId: props.targetNote?.id ?? null,
		poolVersion: String(getClassicEmojiListVersion(customEmojis.value)),
		fullPool: pool,
		isUnicodeItem: (emoji) => 'char' in emoji,
		createDeck: (items) => createRandomEmojiDeck(items),
	});
	randomUsingCustomPool = batch.usingCustomPool;
	randomDeck = batch.deck;
	randomEmojis.value = batch.items;
}

function appendRandomEmojis(count = APPEND_RANDOM_BATCH) {
	if (!emojiPickerShowRandom.value || randomEmojis.value.length >= MAX_RANDOM_SESSION_ITEMS) return;
	const budget = Math.min(count, MAX_RANDOM_SESSION_ITEMS - randomEmojis.value.length);
	const more = randomDeck.draw(budget);
	if (more.length > 0) {
		randomEmojis.value = [...randomEmojis.value, ...more];
	}
}

function computeRandomLookaheadCount(sl: number, cw: number, sw: number, currentCount: number): number {
	if (cw <= 0 || sw <= 0) return 0;
	const lookaheadPx = Math.max(RANDOM_LOOKAHEAD_MIN_PX, cw * RANDOM_LOOKAHEAD_VIEWPORTS);
	const remainingPx = sw - (sl + cw);
	if (remainingPx >= lookaheadPx) return 0;
	const estItemWidth = Math.max(32, sw / Math.max(1, currentCount));
	const deficitItems = Math.ceil((lookaheadPx - remainingPx) / estItemWidth);
	return Math.min(MAX_RANDOM_APPEND_BATCH, Math.max(APPEND_RANDOM_BATCH, deficitItems + 8));
}

function syncRandomTrackScrollState() {
	randomScrollRaf = null;
	const track = randomTrackEl.value;
	if (!track) return;
	const sl = track.scrollLeft;
	const cw = track.clientWidth;
	const sw = track.scrollWidth;
	randomFadeLeft.value = Math.round(Math.min(1, sl / 26) * 30);
	randomCanScrollPrev.value = sl > 6;
	const needed = computeRandomLookaheadCount(sl, cw, sw, randomEmojis.value.length);
	if (needed > 0) {
		appendRandomEmojis(needed);
	}
}

function onRandomTrackScroll() {
	if (randomScrollRaf != null) return;
	randomScrollRaf = window.requestAnimationFrame(syncRandomTrackScrollState);
}

function onRandomTrackWheel(ev: WheelEvent) {
	if (ev.ctrlKey || ev.metaKey) return;
	const track = randomTrackEl.value;
	if (!track) return;
	if (Math.abs(ev.deltaY) > Math.abs(ev.deltaX)) {
		ev.preventDefault();
		track.scrollLeft += ev.deltaY;
		onRandomTrackScroll();
	}
}

function onRandomItemFocus(idx: number) {
	if (idx >= randomEmojis.value.length - 12) {
		appendRandomEmojis();
	}
}

function scrollRandomTrack(direction: -1 | 1) {
	const track = randomTrackEl.value;
	if (!track) return;
	const cw = track.clientWidth;
	const step = Math.max(120, Math.round(cw * 0.65));
	if (direction > 0) {
		const needed = computeRandomLookaheadCount(track.scrollLeft + step, cw, track.scrollWidth, randomEmojis.value.length);
		if (needed > 0) {
			appendRandomEmojis(needed);
		}
	}
	const smooth = prefer.s.animation && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
	const delta = direction * step;
	if (typeof track.scrollBy === 'function') {
		track.scrollBy({ left: delta, behavior: smooth ? 'smooth' : 'auto' });
	} else {
		track.scrollLeft += delta;
		syncRandomTrackScrollState();
	}
}

watch([emojiPickerShowRandom, () => props.targetNote?.id], () => {
	resetRandomEmojis();
});

watch(customEmojis, (next) => {
	if (emojiPickerShowRandom.value && !randomUsingCustomPool && next.length > 0 && randomFadeLeft.value === 0) {
		const pool = buildRandomEmojiPool({
			customEmojis: next,
			unicodeEmojis: emojilist,
			mutingEmojis: [],
			canReact,
		});
		if (pool.length > 0 && !('char' in pool[0])) {
			resetRandomEmojis();
		}
	}
});

watch(() => props.active, (isActive, wasActive) => {
	if (isActive && !wasActive) {
		if (localSessionToken == null) {
			localSessionToken = ensureClassicPickerSessionOpen();
		}
		resetRandomEmojis(true);
	}
});

function reset() {
	if (emojisEl.value) emojisEl.value.scrollTop = 0;
	q.value = '';
	resetRandomEmojis(true);
}

function getKey(emoji: string | Misskey.entities.EmojiSimple | UnicodeEmojiDef): string {
	return typeof emoji === 'string' ? emoji : 'char' in emoji ? emoji.char : `:${emoji.name}:`;
}

function getDef(emoji: string): string | Misskey.entities.EmojiSimple | UnicodeEmojiDef {
	if (emoji.includes(':')) {
		// カスタム絵文字が存在する場合はその情報を持つオブジェクトを返し、
		// サーバの管理画面から削除された等で情報が見つからない場合は名前の文字列をそのまま返しておく（undefinedを返すとエラーになるため）
		const name = emoji.replaceAll(':', '');
		return customEmojisMap.get(name) ?? emoji;
	} else {
		return getUnicodeEmoji(emoji);
	}
}

/** @see MkEmojiPicker.section.vue */
function computeButtonTitle(ev: MouseEvent): void {
	const elm = ev.target as HTMLElement;
	const emoji = elm.dataset.emoji as string;
	elm.title = getEmojiName(emoji);
}

function chosen(emoji: string | Misskey.entities.EmojiSimple | UnicodeEmojiDef, ev?: MouseEvent) {
	const el = ev && (ev.currentTarget ?? ev.target) as HTMLElement | null | undefined;
	if (el && prefer.s.animation) {
		const rect = el.getBoundingClientRect();
		const x = rect.left + (el.offsetWidth / 2);
		const y = rect.top + (el.offsetHeight / 2);
		const { dispose } = os.popup(MkRippleEffect, { x, y }, {
			end: () => dispose(),
		});
	}

	const key = getKey(emoji);
	emit('chosen', key);

	// 最近使った絵文字更新
	if (!pinned.value?.includes(key)) {
		let recents = store.s.recentlyUsedEmojis;
		recents = recents.filter((emoji) => emoji !== key);
		recents.unshift(key);
		store.set('recentlyUsedEmojis', recents.splice(0, 32));
	}
}

function input(): void {
	// Using custom input event instead of v-model to respond immediately on
	// Android, where composition happens on all languages
	// (v-model does not update during composition)
	q.value = searchEl.value?.value ?? '';
}

function paste(event: ClipboardEvent): void {
	const pasted = event.clipboardData?.getData('text') ?? '';
	if (done(pasted)) {
		event.preventDefault();
	}
}

function onKeydown(ev: KeyboardEvent) {
	if (ev.isComposing || ev.key === 'Process' || ev.keyCode === 229) return;
	if (ev.key === 'Enter') {
		ev.preventDefault();
		ev.stopPropagation();
		done();
	}
	if (ev.key === 'Escape') {
		ev.preventDefault();
		ev.stopPropagation();
		emit('esc');
	}
}

function done(query?: string): boolean | void {
	if (query == null) query = q.value.trim();
	if (query == null || typeof query !== 'string') return;

	const q2 = query.replace(/:/g, '');
	const exactMatchCustom = customEmojisMap.get(q2);
	if (exactMatchCustom) {
		chosen(exactMatchCustom);
		return true;
	}
	const exactMatchUnicode = emojilist.find(emoji => emoji.char === q2 || emoji.name === q2);
	if (exactMatchUnicode) {
		chosen(exactMatchUnicode);
		return true;
	}
	if (searchResultCustom.value.length > 0) {
		chosen(searchResultCustom.value[0]);
		return true;
	}
	if (searchResultUnicode.value.length > 0) {
		chosen(searchResultUnicode.value[0]);
		return true;
	}
}

onMounted(() => {
	if (customEmojis.value.length === 0) {
		void ensureCustomEmojisCatalog().catch(() => {});
	}
	if (props.active) {
		localSessionToken = ensureClassicPickerSessionOpen();
		resetRandomEmojis();
		focus();
	}
});

onUnmounted(() => {
	if (randomScrollRaf != null) {
		window.cancelAnimationFrame(randomScrollRaf);
		randomScrollRaf = null;
	}
	if (localSessionToken != null) {
		notifyClassicPickerClosed({ superseded: false, sessionToken: localSessionToken });
		localSessionToken = null;
	}
});

defineExpose({
	focus,
	reset,
});
</script>

<style lang="scss" scoped>
.omfetrab {
	$pad: 8px;

	--eachSize: 45px;
	--columns: 6;
	--rows: 6;

	display: flex;
	flex-direction: column;

	&.s1 {
		--eachSize: 40px;
	}

	&.s2 {
		--eachSize: 45px;
	}

	&.s3 {
		--eachSize: 50px;
	}

	&.s4 {
		--eachSize: 55px;
	}

	&.s5 {
		--eachSize: 60px;
	}

	&.w1 {
		--columns: 5;
	}

	&.w2 {
		--columns: 6;
	}

	&.w3 {
		--columns: 7;
	}

	&.w4 {
		--columns: 8;
	}

	&.w5 {
		--columns: 9;
	}

	&.h1 {
		--rows: 4;
	}

	&.h2 {
		--rows: 6;
	}

	&.h3 {
		--rows: 8;
	}

	&.h4 {
		--rows: 10;
	}

	width: calc((var(--eachSize) * var(--columns)) + (#{$pad} * 2));
	height: calc((var(--eachSize) * var(--rows)) + (#{$pad} * 2));

	&.asDrawer,
	&.asWindow {
		> .emojis ::v-deep(section.random-section) > .random-shell > .random-track-wrap > .random-track > .random-item {
			aspect-ratio: 1 / 1;
			height: auto;
			font-size: 30px;
		}
	}

	&.asDrawer {
		width: 100% !important;

		> .emojis {
			::v-deep(section) {
				> header {
					height: 32px;
					line-height: 32px;
					padding: 0 12px;
					font-size: 15px;
				}

				> .body {
					display: grid;
					grid-template-columns: repeat(var(--columns), 1fr);
					font-size: 30px;

					> .item {
						aspect-ratio: 1 / 1;
						width: auto;
						height: auto;
						min-width: 0;

						&:disabled {
							cursor: not-allowed;
							background: linear-gradient(-45deg, transparent 0% 48%, light-dark(rgba(0, 0, 0, 0.25), rgba(255, 255, 255, 0.15)) 48% 52%, transparent 52% 100%);
							opacity: 1;

							> .emoji {
								filter: grayscale(1);
								mix-blend-mode: exclusion;
								opacity: 0.8;
							}
						}
					}
				}
			}
		}
	}

	&.asWindow {
		width: 100% !important;
		height: 100% !important;

		> .emojis {
			::v-deep(section) {
				> .body {
					display: grid;
					grid-template-columns: repeat(var(--columns), 1fr);
					font-size: 30px;

					> .item {
						aspect-ratio: 1 / 1;
						width: auto;
						height: auto;
						min-width: 0;
						padding: 0;

						&:disabled {
							cursor: not-allowed;
							background: linear-gradient(-45deg, transparent 0% 48%, light-dark(rgba(0, 0, 0, 0.25), rgba(255, 255, 255, 0.15)) 48% 52%, transparent 52% 100%);
							opacity: 1;

							> .emoji {
								filter: grayscale(1);
								mix-blend-mode: exclusion;
								opacity: 0.8;
							}
						}
					}
				}
			}
		}
	}

	> .search {
		width: 100%;
		padding: 12px;
		box-sizing: border-box;
		font-size: 1em;
		outline: none;
		border: none;
		background: transparent;
		color: var(--MI_THEME-fg);

		&:not(:focus):not(.filled) {
			margin-bottom: env(safe-area-inset-bottom, 0px);
		}

		&:not(.filled) {
			order: 1;
			z-index: 2;
			box-shadow: 0px -1px 0 0px var(--MI_THEME-divider);
		}
	}

	> .tabs {
		display: flex;
		display: none;

		> .tab {
			flex: 1;
			height: 38px;
			border-top: solid 0.5px var(--MI_THEME-divider);

			&.active {
				border-top: solid 1px var(--MI_THEME-accent);
				color: var(--MI_THEME-accent);
			}
		}
	}

	> .emojis {
		height: 100%;
		overflow-y: auto;
		overflow-x: hidden;

		scrollbar-width: none;

		&::-webkit-scrollbar {
			display: none;
		}

		> .group {
			&:not(.index) {
				padding: 4px 0 8px 0;
				border-top: solid 0.5px var(--MI_THEME-divider);
			}

			> header {
				/*position: sticky;
				top: 0;
				left: 0;*/
				height: 32px;
				line-height: 32px;
				z-index: 2;
				padding: 0 8px;
				font-size: 12px;
			}
		}

		::v-deep(section) {
			> header {
				position: sticky;
				top: 0;
				left: 0;
				line-height: 28px;
				z-index: 1;
				padding: 0 8px;
				font-size: 12px;
				cursor: pointer;

				&:hover {
					color: var(--MI_THEME-accent);
				}
			}

			> .body {
				position: relative;
				padding: $pad;

				> .item {
					position: relative;
					padding: 0 3px;
					width: var(--eachSize);
					height: var(--eachSize);
					contain: strict;
					border-radius: var(--MI-radius-xs);
					font-size: 24px;

					&:hover {
						background: rgba(0, 0, 0, 0.05);
					}

					&:active {
						background: var(--MI_THEME-accent);
						box-shadow: inset 0 0.15em 0.3em rgba(27, 31, 35, 0.15);
					}

					&:disabled {
						cursor: not-allowed;
						background: linear-gradient(-45deg, transparent 0% 48%, light-dark(rgba(0, 0, 0, 0.25), rgba(255, 255, 255, 0.15)) 48% 52%, transparent 52% 100%);
						opacity: 1;

						> .emoji {
							filter: grayscale(1);
							mix-blend-mode: exclusion;
							opacity: 0.8;
						}
					}

					> .emoji {
						height: 1.25em;
						vertical-align: -.25em;
						pointer-events: none;
						width: 100%;
						object-fit: contain;
					}
				}
			}

			&.result {
				border-bottom: solid 0.5px var(--MI_THEME-divider);

				&:empty {
					display: none;
				}
			}

			&.random-section {
				padding: 2px $pad 6px $pad;

				> .random-shell {
					position: relative;
					display: flex;
					align-items: stretch;
					border-radius: 10px;
					background: color-mix(in srgb, var(--MI_THEME-fg) 4%, transparent);
					border: solid 0.5px var(--MI_THEME-divider);
					overflow: hidden;

					> .random-anchor {
						flex: 0 0 30px;
						display: flex;
						align-items: center;
						justify-content: center;
						color: color-mix(in srgb, var(--MI_THEME-fg) 56%, transparent);
						border-right: solid 0.5px var(--MI_THEME-divider);
						font-size: 15px;
						pointer-events: none;
					}

					> .random-track-wrap {
						position: relative;
						flex: 1 1 auto;
						min-width: 0;

						> .random-track {
							--fade-left: 0px;
							--fade-right: 34px;
							display: flex;
							align-items: center;
							overflow-x: auto;
							overflow-y: hidden;
							scrollbar-width: none;
							overscroll-behavior-x: contain;
							touch-action: pan-x;
							-webkit-overflow-scrolling: touch;
							padding: 2px 0;
							scroll-padding-inline: 34px;
							-webkit-mask-image: linear-gradient(
								to right,
								transparent 0px,
								black var(--fade-left),
								black calc(100% - var(--fade-right)),
								transparent 100%
							);
							mask-image: linear-gradient(
								to right,
								transparent 0px,
								black var(--fade-left),
								black calc(100% - var(--fade-right)),
								transparent 100%
							);

							&::-webkit-scrollbar {
								display: none;
							}

							> .random-item {
								position: relative;
								flex: 0 0 calc(100% / (var(--columns) - 1.45));
								height: var(--eachSize);
								padding: 0 3px;
								box-sizing: border-box;
								contain: layout style;
								border-radius: 6px;
								font-size: 24px;

								&:focus-visible {
									outline: 2px solid var(--MI_THEME-focus);
									outline-offset: -2px;
								}

								&:hover {
									background: color-mix(in srgb, var(--MI_THEME-fg) 6%, transparent);
								}

								&:active {
									background: var(--MI_THEME-accent);
								}

								&:disabled {
									cursor: not-allowed;
									opacity: 0.4;
								}

								> .emoji {
									height: 1.25em;
									vertical-align: -0.25em;
									pointer-events: none;
									width: 100%;
									object-fit: contain;
								}
							}
						}

						> .random-step {
							position: absolute;
							top: 50%;
							transform: translateY(-50%);
							width: 22px;
							height: 28px;
							border-radius: 6px;
							border: solid 0.5px var(--MI_THEME-divider);
							background: var(--MI_THEME-popup);
							color: var(--MI_THEME-fg);
							display: flex;
							align-items: center;
							justify-content: center;
							font-size: 13px;
							opacity: 0;
							pointer-events: none;
							touch-action: manipulation;
							transition: opacity 150ms ease, transform 120ms ease;
							z-index: 2;
							box-shadow: 0 2px 6px color-mix(in srgb, black 14%, transparent);

							&:focus-visible {
								opacity: 0.96;
								pointer-events: auto;
								outline: 2px solid var(--MI_THEME-focus);
								outline-offset: 1px;
							}

							&.prev {
								left: 4px;
							}

							&.next {
								right: 4px;
							}
						}

						@media (hover: hover) {
							&:hover > .random-step.visible {
								opacity: 0.92;
								pointer-events: auto;
							}

							> .random-step:hover {
								transform: translateY(-50%) scale(1.06);
							}
						}
					}
				}
			}
		}
	}
}
</style>
