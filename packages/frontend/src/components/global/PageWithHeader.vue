<!--
SPDX-FileCopyrightText: syuilo and misskey-project
SPDX-License-Identifier: AGPL-3.0-only
-->

<template>
<div
	v-if="independentScroll"
	:class="$style.independentRoot"
>
	<div ref="overlayHeaderEl" :class="$style.overlayHeader">
		<MkPageHeader
			v-model:tab="tab"
			v-bind="pageHeaderProps"
			:manualScrollToTop="true"
			:class="{ _spacer: spacer }"
			@scrollToTop="emit('scrollToTop')"
		/>
	</div>
	<div
		:class="[$style.independentBody, { _spacer: spacer }]"
		:style="{ '--MI-stickyTop': `${stickyTopPx}px`, '--MI-stickyBottom': `${stickyBottomPx}px` }"
	>
		<slot></slot>
	</div>
	<div ref="overlayFooterEl" :class="$style.overlayFooter">
		<slot name="footer"></slot>
	</div>
</div>
<div v-else ref="rootEl" :class="[$style.root, reversed ? '_pageScrollableReversed' : '_pageScrollable']">
	<MkStickyContainer>
		<template #header><MkPageHeader v-model:tab="tab" v-bind="pageHeaderProps" :class="{ _spacer: spacer }"/></template>
		<div :class="[ $style.body, { _spacer: spacer } ]">
			<MkSwiper v-if="prefer.s.enableHorizontalSwipe && swipable && props.tabs && props.tabs.length > 1" v-model:tab="tab" :class="$style.swiper" :tabs="props.tabs" :page="props.page">
				<slot></slot>
			</MkSwiper>
			<slot v-else></slot>
		</div>
		<template #footer><slot name="footer"></slot></template>
	</MkStickyContainer>
</div>
</template>

<script lang="ts" setup>
import { computed, inject, onActivated, onMounted, onUnmounted, provide, ref, useTemplateRef, watch } from 'vue';
import { scrollInContainer } from '@@/js/scroll.js';
import type { PageHeaderProps } from './MkPageHeader.vue';
import { useScrollPositionKeeper } from '@/use/use-scroll-position-keeper.js';
import MkSwiper from '@/components/MkSwiper.vue';
import { useRouter } from '@/router.js';
import { prefer } from '@/preferences.js';
import { DI } from '@/di.js';

const props = withDefaults(defineProps<PageHeaderProps & {
	reversed?: boolean;
	swipable?: boolean;
	page?: string;
	spacer?: boolean;
	independentScroll?: boolean;
}>(), {
	reversed: false,
	swipable: true,
	page: undefined,
	spacer: false,
	independentScroll: false,
});

const emit = defineEmits<{
	(ev: 'scrollToTop'): void;
}>();

const pageHeaderProps = computed(() => {
	const { reversed, spacer, independentScroll, swipable, page, tab, ...rest } = props;
	return rest;
});

const tab = defineModel<string>('tab');
const rootEl = useTemplateRef('rootEl');
const overlayHeaderEl = useTemplateRef('overlayHeaderEl');
const overlayFooterEl = useTemplateRef('overlayFooterEl');

const stickyTopPx = ref(0);
const stickyBottomPx = ref(0);
let overlayResizeObserver: ResizeObserver | null = null;

if (props.independentScroll) {
	const parentStickyTop = inject(DI.currentStickyTop, ref(0));
	const childStickyTop = ref(0);
	provide(DI.currentStickyTop, childStickyTop);

	const parentStickyBottom = inject(DI.currentStickyBottom, ref(0));
	const childStickyBottom = ref(0);
	provide(DI.currentStickyBottom, childStickyBottom);

	const calcOverlayMetrics = () => {
		const headerEl = overlayHeaderEl.value;
		const footerEl = overlayFooterEl.value;
		if (headerEl && !headerEl.isConnected) return;
		if (footerEl && !footerEl.isConnected) return;
		if (!headerEl && !footerEl) return;
		const headerHeight = headerEl?.offsetHeight ?? 0;
		const footerHeight = footerEl?.offsetHeight ?? 0;
		stickyTopPx.value = headerHeight;
		stickyBottomPx.value = footerHeight;
		childStickyTop.value = parentStickyTop.value + headerHeight;
		childStickyBottom.value = parentStickyBottom.value + footerHeight;
	};

	onMounted(() => {
		calcOverlayMetrics();
		watch([parentStickyTop, parentStickyBottom], calcOverlayMetrics);
		if (typeof ResizeObserver !== 'undefined') {
			overlayResizeObserver = new ResizeObserver(calcOverlayMetrics);
			if (overlayHeaderEl.value) overlayResizeObserver.observe(overlayHeaderEl.value);
			if (overlayFooterEl.value) overlayResizeObserver.observe(overlayFooterEl.value);
		}
	});

	onActivated(calcOverlayMetrics);

	onUnmounted(() => {
		overlayResizeObserver?.disconnect();
		overlayResizeObserver = null;
	});
}

useScrollPositionKeeper(rootEl);

const router = useRouter();

router.useListener('same', () => {
	scrollToTop();
});

function scrollToTop() {
	if (props.independentScroll) {
		emit('scrollToTop');
		return;
	}
	if (rootEl.value) scrollInContainer(rootEl.value, { top: 0, behavior: 'smooth' });
}

defineExpose({
	scrollToTop,
});
</script>

<style lang="scss" module>
.root {

}

.body, .swiper {
	min-height: calc(100cqh - (var(--MI-stickyTop, 0px) + var(--MI-stickyBottom, 0px)));
}

.independentRoot {
	position: relative;
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	grid-template-rows: minmax(0, 1fr);
	width: 100%;
	height: 100%;
	overflow: clip;
	background: var(--MI_THEME-bg);
}

.overlayHeader {
	grid-area: 1 / 1;
	align-self: start;
	position: sticky;
	top: 0;
	z-index: 20;
	width: 100%;
	min-width: 0;
}

.independentBody {
	grid-area: 1 / 1;
	position: relative;
	z-index: 0;
	width: 100%;
	height: 100%;
	min-width: 0;
	min-height: 0;
	overflow: clip;
}

.overlayFooter {
	grid-area: 1 / 1;
	align-self: end;
	position: sticky;
	bottom: 0;
	z-index: 20;
	width: 100%;
	min-width: 0;
	pointer-events: none;

	> * {
		pointer-events: auto;
	}
}
</style>
