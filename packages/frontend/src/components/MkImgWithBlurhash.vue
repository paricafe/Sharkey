<!--
SPDX-FileCopyrightText: syuilo and misskey-project
SPDX-License-Identifier: AGPL-3.0-only
-->

<template>
<div ref="root" :class="['chromatic-ignore', $style.root, { [$style.cover]: cover }]" :title="title ?? ''">
	<TransitionGroup
		:duration="prefer.s.animation && props.transition?.duration || undefined"
		:enterActiveClass="prefer.s.animation && props.transition?.enterActiveClass || undefined"
		:leaveActiveClass="prefer.s.animation && (props.transition?.leaveActiveClass ?? $style.transition_leaveActive) || undefined"
		:enterFromClass="prefer.s.animation && props.transition?.enterFromClass || undefined"
		:leaveToClass="prefer.s.animation && props.transition?.leaveToClass || undefined"
		:enterToClass="prefer.s.animation && props.transition?.enterToClass || undefined"
		:leaveFromClass="prefer.s.animation && props.transition?.leaveFromClass || undefined"
	>
		<div
			v-if="onlyAvgColor"
			v-show="hide"
			key="avg"
			:class="$style.canvas"
			:style="avgColorStyle"
			:title="title ?? undefined"
		/>
		<canvas
			v-else
			v-show="hide"
			key="canvas"
			ref="canvas"
			:class="$style.canvas"
			:width="canvasWidth"
			:height="canvasHeight"
			:title="title ?? undefined"
			draggable="false"
			tabindex="-1"
			style="-webkit-user-drag: none;"
		/>
		<img
			key="img"
			ref="img"
			:height="imgHeight ?? undefined"
			:width="imgWidth ?? undefined"
			:class="$style.img"
			:loading="props.loading"
			decoding="async"
			:src="effectiveSrc ?? undefined"
			:title="title ?? undefined"
			:alt="alt ?? undefined"
			draggable="false"
			tabindex="-1"
			:style="imgStyle"
			@load="onImgLoad"
		/>
	</TransitionGroup>
</div>
</template>

<script lang="ts">
import DrawBlurhash from '@/workers/draw-blurhash?worker';
import TestWebGL2 from '@/workers/test-webgl2?worker';
import { WorkerMultiDispatch } from '@@/js/worker-multi-dispatch.js';
import { extractAvgColorFromBlurhash } from '@@/js/extract-avg-color-from-blurhash.js';

const canvasPromise = new Promise<WorkerMultiDispatch | HTMLCanvasElement>(resolve => {
	if (import.meta.env.MODE === 'test') {
		const canvas = window.document.createElement('canvas');
		canvas.width = 64;
		canvas.height = 64;
		resolve(canvas);
		return;
	}
	const testWorker = new TestWebGL2();
	testWorker.addEventListener('message', event => {
		if (event.data.result) {
			const workers = new WorkerMultiDispatch(
				() => new DrawBlurhash(),
				Math.min(navigator.hardwareConcurrency - 1, 4),
			);
			resolve(workers);
		} else {
			const canvas = window.document.createElement('canvas');
			canvas.width = 64;
			canvas.height = 64;
			resolve(canvas);
		}
		testWorker.terminate();
	});
});
</script>

<script lang="ts" setup>
import { computed, inject, onMounted, onUnmounted, useTemplateRef, watch, ref } from 'vue';
import { v4 as uuid } from 'uuid';
import { render } from 'buraha';
import { prefer } from '@/preferences.js';
import { DI } from '@/di.js';
import { hasDecodedImage, markImageDecoded } from '@/utility/decoded-image-cache.js';

const props = withDefaults(defineProps<{
	transition?: {
		duration?: number | { enter: number; leave: number; };
		enterActiveClass?: string;
		leaveActiveClass?: string;
		enterFromClass?: string;
		leaveToClass?: string;
		enterToClass?: string;
		leaveFromClass?: string;
	} | null;
	src?: string | null;
	hash?: string | null;
	alt?: string | null;
	title?: string | null;
	height?: number;
	width?: number;
	cover?: boolean;
	forceBlurhash?: boolean;
	onlyAvgColor?: boolean;
	loading?: 'eager' | 'lazy';
}>(), {
	transition: null,
	src: null,
	alt: '',
	title: null,
	height: 64,
	width: 64,
	cover: true,
	forceBlurhash: false,
	onlyAvgColor: false,
	loading: 'eager',
});

const viewId = uuid();

const panelVisible = inject(DI.timelinePanelVisible, null);
const hasActivated = ref(panelVisible == null ? true : panelVisible.value);
if (panelVisible != null && !hasActivated.value) {
	const stopPanelWatch = watch(panelVisible, (v) => {
		if (v) {
			hasActivated.value = true;
			stopPanelWatch();
		}
	});
}

const effectiveSrc = computed(() => (
	props.forceBlurhash || !hasActivated.value ? null : props.src
));

const canvas = useTemplateRef('canvas');
const root = useTemplateRef('root');
const img = useTemplateRef('img');
const loaded = ref(Boolean(effectiveSrc.value && hasDecodedImage(effectiveSrc.value)));
const canvasWidth = ref(64);
const canvasHeight = ref(64);
const imgWidth = ref(props.width);
const imgHeight = ref(props.height);
const bitmapTmp = ref<CanvasImageSource | undefined>();
const hide = computed(() => !loaded.value || props.forceBlurhash);

const avgColorStyle = computed(() => {
	const color = (props.hash != null && extractAvgColorFromBlurhash(props.hash)) || '#888';
	return { backgroundColor: color };
});

const imgStyle = computed(() => {
	if (hide.value && !props.forceBlurhash) {
		return {
			'-webkit-user-drag': 'none',
			position: 'absolute',
			inset: '0',
			opacity: '0',
			pointerEvents: 'none',
		} as const;
	}
	if (hide.value) {
		return {
			'-webkit-user-drag': 'none',
			display: 'none',
		} as const;
	}
	return { '-webkit-user-drag': 'none' } as const;
});

function markLoaded(src: string) {
	if (effectiveSrc.value !== src) return;
	markImageDecoded(src);
	loaded.value = true;
}

function onImgLoad(ev: Event) {
	const src = effectiveSrc.value;
	const el = (ev.currentTarget as HTMLImageElement | null) ?? img.value;
	if (src != null && src !== '' && (!el || el.complete)) {
		markLoaded(src);
	}
}

function waitForDecode() {
	const src = effectiveSrc.value;
	if (src != null && src !== '') {
		if (hasDecodedImage(src) || (img.value?.complete && img.value.naturalWidth > 0)) {
			markLoaded(src);
			return;
		}
		loaded.value = false;
		if (props.loading === 'eager') {
			const el = img.value;
			if (!el || !el.getAttribute('src') || typeof el.decode !== 'function') return;
			el.decode().then(() => {
				if (effectiveSrc.value === src && img.value?.complete && img.value.naturalWidth > 0) {
					markLoaded(src);
				}
			}, () => {
				if (effectiveSrc.value === src && img.value?.complete && img.value.naturalWidth > 0) {
					markLoaded(src);
				}
			});
		}
	} else {
		loaded.value = false;
	}
}

watch([() => props.width, () => props.height, root], () => {
	const ratio = props.width / props.height;
	if (ratio > 1) {
		canvasWidth.value = Math.round(64 * ratio);
		canvasHeight.value = 64;
	} else {
		canvasWidth.value = 64;
		canvasHeight.value = Math.round(64 / ratio);
	}

	const clientWidth = root.value?.clientWidth ?? 300;
	imgWidth.value = clientWidth;
	imgHeight.value = Math.round(clientWidth / ratio);
}, {
	immediate: true,
});

function drawImage(bitmap: CanvasImageSource) {
	if (!canvas.value) {
		bitmapTmp.value = bitmap;
		return;
	}

	bitmapTmp.value = undefined;
	const ctx = canvas.value.getContext('2d');
	if (!ctx) return;
	ctx.drawImage(bitmap, 0, 0, canvasWidth.value, canvasHeight.value);
}

function drawAvg() {
	if (!canvas.value) return;

	const color = (props.hash != null && extractAvgColorFromBlurhash(props.hash)) || '#888';

	const ctx = canvas.value.getContext('2d');
	if (!ctx) return;

	ctx.beginPath();
	ctx.fillStyle = color;
	ctx.fillRect(0, 0, canvasWidth.value, canvasHeight.value);
}

async function draw() {
	if (props.onlyAvgColor) return;
	if (import.meta.env.MODE === 'test' && props.hash == null) return;

	drawAvg();

	if (props.hash == null) return;

	const work = await canvasPromise;
	if (work instanceof WorkerMultiDispatch) {
		work.postMessage(
			{
				id: viewId,
				hash: props.hash,
			},
			undefined,
		);
	} else {
		try {
			render(props.hash, work);
			drawImage(work);
		} catch (error) {
			console.error('Error occurred during drawing blurhash', error);
		}
	}
}

function workerOnMessage(event: MessageEvent) {
	if (event.data.id !== viewId) return;
	drawImage(event.data.bitmap as ImageBitmap);
}

if (!props.onlyAvgColor) {
	void canvasPromise.then(work => {
		if (work instanceof WorkerMultiDispatch) {
			work.addListener(workerOnMessage);
		}

		void draw();
	});
}

watch(effectiveSrc, () => {
	waitForDecode();
}, {
	immediate: true,
	flush: 'post',
});

watch(() => props.hash, () => {
	void draw();
});

onMounted(() => {
	if (bitmapTmp.value) {
		drawImage(bitmapTmp.value);
	}
	waitForDecode();
});

onUnmounted(() => {
	if (!props.onlyAvgColor) {
		void canvasPromise.then(work => {
			if (work instanceof WorkerMultiDispatch) {
				work.removeListener(workerOnMessage);
			}
		});
	}
});
</script>

<style lang="scss" module>
.transition_leaveActive {
	position: absolute;
	top: 0;
	left: 0;
}
.root {
	position: relative;
	width: 100%;
	height: 100%;

	&.cover {
		> .canvas,
		> .img {
			object-fit: cover;
		}
	}
}

.canvas,
.img {
	display: block;
	width: 100%;
	height: 100%;
}

.canvas {
	object-fit: contain;
}

.img {
	object-fit: contain;
}
</style>
