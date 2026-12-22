<!--
SPDX-FileCopyrightText: syuilo and misskey-project
SPDX-License-Identifier: AGPL-3.0-only
-->

<template>
<PageWithHeader>
	<MkTimelineEventPane v-if="activeEventTab" :eventTab="activeEventTab" :active="true"/>
	<MkResult v-else type="empty"/>
</PageWithHeader>
</template>

<script lang="ts" setup>
import MkTimelineEventPane from '@/components/events/MkTimelineEventPane.vue';
import { activeEventTab, eventIcon } from '@/utility/event-tab.js';
import { definePage } from '@/page.js';
import { i18n } from '@/i18n.js';

definePage(() => ({
	title: activeEventTab.value?.title ?? i18n.ts.timeline,
	icon: eventIcon.value,
}));
</script>
