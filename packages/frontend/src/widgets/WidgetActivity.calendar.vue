<!--
SPDX-FileCopyrightText: syuilo and misskey-project
SPDX-License-Identifier: AGPL-3.0-only
-->

<template>
<svg viewBox="0 0 21 7">
	<rect
		v-for="record in activity" class="day"
		width="1" height="1"
		:x="record.x" :y="record.date.weekday"
		rx="1" ry="1"
		fill="transparent"
	>
		<title>{{ record.date.year }}/{{ record.date.month + 1 }}/{{ record.date.day }}</title>
	</rect>
	<rect
		v-for="record in activity" class="day"
		:width="record.v" :height="record.v"
		:x="record.x + ((1 - record.v) / 2)" :y="record.date.weekday + ((1 - record.v) / 2)"
		rx="1" ry="1"
		:fill="record.color"
		style="pointer-events: none;"
	/>
	<rect
		v-if="activity.length" class="today"
		width="1" height="1"
		:x="activity[0].x" :y="activity[0].date.weekday"
		rx="1" ry="1"
		fill="none"
		stroke-width="0.1"
		stroke="#f73520"
	/>
</svg>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

const props = defineProps<{
	activity: { notes: number; replies: number; renotes: number }[];
}>();

const activity = computed(() => {
	const totals = props.activity.map(d => d.notes + d.replies + d.renotes);
	const peak = Math.max(0, ...totals);
	const now = new Date();
	let x = 20;
	return totals.map((total, i) => {
		const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
		const weekday = day.getDay();
		const v = peak === 0 ? 0 : Math.min(1, 2 * total / peak);
		const hue = weekday === 0 || weekday === 6 ? 275 : 170;
		return {
			x: weekday === 0 ? x-- : x,
			date: { year: day.getFullYear(), month: day.getMonth(), day: day.getDate(), weekday },
			v,
			color: `hsl(${hue}, ${v * 100}%, ${15 + ((1 - v) * 80)}%)`,
		};
	});
});
</script>

<style lang="scss" scoped>
svg {
	display: block;
	padding: 16px;
	width: 100%;
	box-sizing: border-box;

	> rect {
		transform-origin: center;

		&.day {
			&:hover {
				fill: rgba(#000, 0.05);
			}
		}
	}
}
</style>
