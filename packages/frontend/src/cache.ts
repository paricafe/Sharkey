/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import * as Misskey from 'misskey-js';
import { Cache } from '@/utility/cache.js';
import { misskeyApi } from '@/utility/misskey-api.js';

export const clipsCache = new Cache<Misskey.entities.Clip[]>(1000 * 60 * 30, () => misskeyApi('clips/list'));
export const rolesCache = new Cache(1000 * 60 * 30, () => misskeyApi('admin/roles/list'));
export const userListsCache = new Cache<Misskey.entities.UserList[]>(1000 * 60 * 30, () => misskeyApi('users/lists/list'));
export const antennasCache = new Cache<Misskey.entities.Antenna[]>(1000 * 60 * 30, () => misskeyApi('antennas/list'));
export const favoritedChannelsCache = new Cache<Misskey.entities.Channel[]>(1000 * 60 * 30, () => misskeyApi('channels/my-favorites', { limit: 100 }));
export const followedChannelsCache = new Cache<Misskey.entities.Channel[]>(1000 * 60 * 30, () => misskeyApi('channels/followed', { limit: 100 }));

const NOTE_CACHE_MAX = 128;
const NOTE_CACHE_TTL_MS = 1000 * 60 * 5;
const cachedNotesById = new Map<string, { note: Misskey.entities.Note; expiresAt: number }>();

export function getCachedNote(noteId: string): Misskey.entities.Note | null {
	const entry = cachedNotesById.get(noteId);
	if (!entry) return null;
	if (Date.now() > entry.expiresAt) {
		cachedNotesById.delete(noteId);
		return null;
	}
	cachedNotesById.delete(noteId);
	cachedNotesById.set(noteId, entry);
	return entry.note;
}

export function setCachedNote(note: Misskey.entities.Note | null | undefined): void {
	if (!note || !note.id) return;
	if (cachedNotesById.has(note.id)) {
		cachedNotesById.delete(note.id);
	} else if (cachedNotesById.size >= NOTE_CACHE_MAX) {
		const oldest = cachedNotesById.keys().next().value;
		if (oldest !== undefined) cachedNotesById.delete(oldest);
	}
	cachedNotesById.set(note.id, {
		note,
		expiresAt: Date.now() + NOTE_CACHE_TTL_MS,
	});
}

export function deleteCachedNote(noteId: string): void {
	cachedNotesById.delete(noteId);
}

const USER_DETAILED_CACHE_MAX = 32;
const USER_DETAILED_CACHE_TTL_MS = 1000 * 60 * 5;
const userDetailedByAcct = new Map<string, { user: Misskey.entities.UserDetailed; expiresAt: number }>();

function makeUserAcctKey(username: string, host: string | null | undefined): string {
	const normUser = username.toLowerCase();
	const normHost = host ? host.toLowerCase() : '';
	return `${normUser}@${normHost}`;
}

export function getCachedUserDetailed(username: string, host: string | null | undefined): Misskey.entities.UserDetailed | null {
	const key = makeUserAcctKey(username, host);
	const entry = userDetailedByAcct.get(key);
	if (!entry) return null;
	if (Date.now() > entry.expiresAt) {
		userDetailedByAcct.delete(key);
		return null;
	}
	userDetailedByAcct.delete(key);
	userDetailedByAcct.set(key, entry);
	return entry.user;
}

export function setCachedUserDetailed(user: Misskey.entities.UserDetailed): void {
	const key = makeUserAcctKey(user.username, user.host);
	if (userDetailedByAcct.has(key)) {
		userDetailedByAcct.delete(key);
	} else if (userDetailedByAcct.size >= USER_DETAILED_CACHE_MAX) {
		const oldest = userDetailedByAcct.keys().next().value;
		if (oldest !== undefined) userDetailedByAcct.delete(oldest);
	}
	userDetailedByAcct.set(key, {
		user,
		expiresAt: Date.now() + USER_DETAILED_CACHE_TTL_MS,
	});
}

export function deleteCachedUserDetailed(username: string, host: string | null | undefined): void {
	userDetailedByAcct.delete(makeUserAcctKey(username, host));
}
