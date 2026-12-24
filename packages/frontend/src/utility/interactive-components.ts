/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { retryDynamicImport } from '@@/js/network.js';

let postForm: Promise<typeof import('@/components/MkPostFormDialog.vue')> | null = null;
let emojiPicker: Promise<typeof import('@/components/MkEmojiPickerDialog.vue')> | null = null;
let launchPad: Promise<typeof import('@/components/MkLaunchPad.vue')> | null = null;
let driveSelectDialog: Promise<typeof import('@/components/MkDriveSelectDialog.vue')> | null = null;
let loadedPostForm: typeof import('@/components/MkPostFormDialog.vue')['default'] | undefined;
let loadedEmojiPicker: typeof import('@/components/MkEmojiPickerDialog.vue')['default'] | undefined;

export function getPostForm() {
	return loadedPostForm;
}

export function getEmojiPicker() {
	return loadedEmojiPicker;
}

export function loadPostForm() {
	return postForm ??= retryDynamicImport(() => import('@/components/MkPostFormDialog.vue')).then(module => {
		loadedPostForm = module.default;
		return module;
	}).catch(error => {
		postForm = null;
		throw error;
	});
}

export function loadEmojiPicker() {
	return emojiPicker ??= retryDynamicImport(() => import('@/components/MkEmojiPickerDialog.vue')).then(module => {
		loadedEmojiPicker = module.default;
		return module;
	}).catch(error => {
		emojiPicker = null;
		throw error;
	});
}

export function loadLaunchPad() {
	return launchPad ??= retryDynamicImport(() => import('@/components/MkLaunchPad.vue')).catch(error => {
		launchPad = null;
		throw error;
	});
}

export function loadDriveSelectDialog() {
	return driveSelectDialog ??= retryDynamicImport(() => import('@/components/MkDriveSelectDialog.vue')).catch(error => {
		driveSelectDialog = null;
		throw error;
	});
}

export function preloadInteractiveComponents() {
	return Promise.all([loadPostForm(), loadEmojiPicker()]);
}
