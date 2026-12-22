<!--
SPDX-FileCopyrightText: syuilo and misskey-project
SPDX-License-Identifier: AGPL-3.0-only
-->

<template>
<div class="_gaps_m">
	<MkInfo>
		<img src="/static-assets/icons/shweet.png" alt="" width="28" height="28" style="vertical-align: middle"/>
		{{ i18n.ts.pariPlusInfo }}
	</MkInfo>
	<FormSection>
		<div class="_gaps_m">
			<div class="label">{{ i18n.ts.pariPlusAppearanceSettings }}</div>
			<div class="_gaps_s">
				<MkSelect v-model="defaultFont.fontFace" :items="defaultFont.fontList.map(x => ({label: x.name, value: x.id}))">
					<template #label>{{ i18n.ts.pariPlusFontPicker }}</template>
					<template #caption>
						{{ i18n.ts.pariFontHint }}
					</template>
				</MkSelect>
				<MkRadios v-if="defaultFont.availableTypes.length > 0" :key="defaultFont.fontFace" v-model="defaultFont.fontFaceType">
					<template #label>{{ i18n.ts.appearance }}</template>
					<option v-for="item in defaultFont.availableTypes" :key="item.id" :value="item.id">{{ item.name }}</option>
				</MkRadios>
			</div>
		</div>
	</FormSection>

	<FormSection>
		<div class="_gaps_m">
			<div class="label">{{ i18n.ts.pariPlusNoteSettings }}</div>
			<div class="_gaps_s">
				<MkPreferenceContainer k="showTranslationButtonInNoteFooter">
					<MkSwitch v-model="enableTranslateButton">{{ i18n.ts.enableTranslateButton }}</MkSwitch>
				</MkPreferenceContainer>
				<MkPreferenceContainer k="showDetailTimeWhenHover">
					<MkSwitch v-model="showDetailTimeWhenHover">{{ i18n.ts.showDetailTimeWhenHover }}</MkSwitch>
				</MkPreferenceContainer>
				<MkPreferenceContainer k="clickToOpen">
					<MkSwitch v-model="noteClickToOpen">{{ i18n.ts.noteClickToOpen }}</MkSwitch>
				</MkPreferenceContainer>
				<MkPreferenceContainer k="enableFallbackReactButton">
					<MkSwitch v-model="enableFallbackReactButton">{{ i18n.ts.enableFallbackReactButton }}</MkSwitch>
				</MkPreferenceContainer>
				<MkPreferenceContainer k="enableMFMCheatsheet">
					<MkSwitch v-model="enableMFMCheatsheet">{{ i18n.ts.enableMFMCheatsheet }}</MkSwitch>
				</MkPreferenceContainer>
				<MkPreferenceContainer k="enableUndoClearPostForm">
					<MkSwitch v-model="enableUndoClearPostForm">{{ i18n.ts.enableUndoClearPostForm }}</MkSwitch>
				</MkPreferenceContainer>
				<MkPreferenceContainer k="collapseNotesRepliedTo">
					<MkSwitch v-model="collapseNotesRepliedTo">{{ i18n.ts.collapseNotesRepliedTo }}</MkSwitch>
				</MkPreferenceContainer>
				<MkPreferenceContainer k="alwaysCollapseRenotes">
					<MkSwitch v-model="alwaysCollapseRenotes">{{ i18n.ts.alwaysCollapseRenotes }}</MkSwitch>
				</MkPreferenceContainer>
				<MkPreferenceContainer k="collapseEverything">
					<MkSwitch v-model="collapseEverything">
						<template #label>{{ i18n.ts.collapseEverything }}</template>
						<template #caption><i class="ti ti-alert-triangle" style="color: var(--MI_THEME-warn);"></i>{{ i18n.ts.collapseEverythingDescription }}</template>
					</MkSwitch>
				</MkPreferenceContainer>
				<MkPreferenceContainer k="disableReactionsViewer">
					<MkSwitch v-model="disableReactionsViewer">{{ i18n.ts.disableReactionsViewer }}</MkSwitch>
				</MkPreferenceContainer>
				<MkPreferenceContainer k="emojiAutoSpacing">
					<MkSwitch v-model="emojiAutoSpacing">{{ i18n.ts.emojiAutoSpacing }}</MkSwitch>
				</MkPreferenceContainer>
				<MkPreferenceContainer k="renderEmojiInPostForm">
					<MkSwitch v-model="renderEmojiInPostForm">
						<template #label>{{ i18n.ts.renderEmojiInPostForm }}</template>
						<template #caption>{{ i18n.ts.renderEmojiInPostFormDescription }}</template>
					</MkSwitch>
				</MkPreferenceContainer>
				<MkPreferenceContainer k="clickToShowInstanceTickerWindow">
					<MkSwitch v-model="clickToShowInstanceTickerWindow">{{ i18n.ts.clickToShowInstanceTickerWindow }}</MkSwitch>
				</MkPreferenceContainer>
				<MkPreferenceContainer k="autoSpacing">
					<MkSwitch v-model="autoSpacing">
						<template #label>{{ i18n.ts.autoSpacing }}</template>
						<template #caption>{{ i18n.ts.autoSpacingDescription }}</template>
					</MkSwitch>
				</MkPreferenceContainer>
			</div>
		</div>
	</FormSection>
</div>
</template>

<script lang="ts" setup>
import { i18n } from '@/i18n.js';
import { definePage } from '@/page.js';
import { prefer } from '@/preferences.js';
import { getDefaultFontSettings } from '@/utility/font-settings.js';

import MkSwitch from '@/components/MkSwitch.vue';
import MkSelect from '@/components/MkSelect.vue';
import MkRadios from '@/components/MkRadios.vue';
import MkInfo from '@/components/MkInfo.vue';
import FormSection from '@/components/form/section.vue';
import MkPreferenceContainer from '@/components/MkPreferenceContainer.vue';

const defaultFont = getDefaultFontSettings();

const enableTranslateButton = prefer.model('showTranslationButtonInNoteFooter');
const showDetailTimeWhenHover = prefer.model('showDetailTimeWhenHover');
const noteClickToOpen = prefer.model('clickToOpen');
const enableFallbackReactButton = prefer.model('enableFallbackReactButton');
const enableMFMCheatsheet = prefer.model('enableMFMCheatsheet');
const enableUndoClearPostForm = prefer.model('enableUndoClearPostForm');
const autoSpacing = prefer.model('autoSpacing');
const collapseNotesRepliedTo = prefer.model('collapseNotesRepliedTo');
const alwaysCollapseRenotes = prefer.model('alwaysCollapseRenotes');
const collapseEverything = prefer.model('collapseEverything');
const disableReactionsViewer = prefer.model('disableReactionsViewer');
const emojiAutoSpacing = prefer.model('emojiAutoSpacing');
const renderEmojiInPostForm = prefer.model('renderEmojiInPostForm');
const clickToShowInstanceTickerWindow = prefer.model('clickToShowInstanceTickerWindow');

definePage(() => ({
	title: 'Shweet Plus',
	icon: 'ti ti-plus',
}));
</script>
