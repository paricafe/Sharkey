/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import type { entities } from 'misskey-js';
import { applyOverlayNoteReaction, createNoteReactionOutbox, readStoredCurrentAccountId } from '@@/js/note-reaction-outbox.js';
import { $i } from '@/i.js';
import { misskeyApi } from '@/utility/misskey-api.js';

type Note = entities.Note;
const captures = new Map<string, Set<() => Note>>();

function updateVisibleNotes(id: string, reaction: string | null) {
	for (const getNote of captures.get(id) ?? []) {
		const note = getNote();
		if (note.id === id) Object.assign(note, applyOverlayNoteReaction(note, reaction));
	}
}

async function refreshNote(noteId: string) {
	if (!captures.has(noteId)) return;
	const note = await misskeyApi('notes/show', { noteId });
	if (!outbox.isPending(noteId)) updateVisibleNotes(noteId, note.myReaction ?? null);
}

export const outbox = createNoteReactionOutbox({
	getAccountId: () => $i && $i.id === readStoredCurrentAccountId() ? $i.id : null,
	sendCreate: async ({ noteId, reaction, idempotencyKey, timeoutMs, keepalive }) => {
		await misskeyApi('notes/reactions/create', { noteId, reaction }, undefined, undefined, {
			idempotencyKey,
			timeoutMs,
			keepalive,
			silent: true,
		});
	},
	sendDelete: async ({ noteId, idempotencyKey, timeoutMs, keepalive }) => {
		await misskeyApi('notes/reactions/delete', { noteId }, undefined, undefined, {
			idempotencyKey,
			timeoutMs,
			keepalive,
			silent: true,
		});
	},
	onSettled: ({ noteId, outcome, desired }) => {
		if (outcome === 'converged') updateVisibleNotes(noteId, desired);
		if (outcome === 'terminal') void refreshNote(noteId).catch(error => console.error('Failed to refresh reaction', error));
	},
	onRemoteUpdate: ({ noteId, desired, hasEntry }) => {
		if (hasEntry) updateVisibleNotes(noteId, desired);
		else void refreshNote(noteId).catch(error => console.error('Failed to refresh reaction', error));
	},
});

export function captureReactions(getNote: () => Note) {
	const id = getNote().id;
	const entries = captures.get(id) ?? new Set<() => Note>();
	entries.add(getNote);
	captures.set(id, entries);
	const pending = outbox.getPending(id);
	if (pending) updateVisibleNotes(id, pending.desired);
	return () => {
		entries.delete(getNote);
		if (!entries.size) captures.delete(id);
	};
}

export function submitNoteReaction(note: Note, desired: string | null) {
	if (!$i || $i.id !== readStoredCurrentAccountId()) return;
	outbox.enqueue({
		targetKey: note.id,
		currentConfirmed: note.myReaction ?? null,
		desired,
	});
	updateVisibleNotes(note.id, desired);
}
