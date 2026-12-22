/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { host } from '@@/js/config.js';
import { readStoredAccounts } from '@@/js/stored-accounts.js';
import type * as Misskey from 'misskey-js';
import { idbGet, idbSet } from '@/runtime/idb.js';
import { getAccount } from '@/runtime/session.js';

export const LOCAL_NOTE_DRAFT_LIMIT = 200;
const SCHEDULE_ID_PREFIX = 'sched:';
const MAX_SCHEDULE_LOOKUP_PAGES = 5;

type StoredDraftRecord = {
	id: string;
	createdAt: string;
	updatedAt: string;
	userId: string;
	text: string | null;
	cw: string | null;
	visibility: Misskey.entities.Note['visibility'];
	localOnly: boolean;
	reactionAcceptance: Misskey.entities.Note['reactionAcceptance'];
	visibleUserIds: string[];
	fileIds: string[];
	hashtag: string | null;
	poll: {
		choices: string[];
		multiple: boolean;
		expiresAt: number | null;
		expiredAfter: number | null;
	} | null;
	replyId: string | null;
	renoteId: string | null;
	channelId: string | null;
	scheduledAt: number | null;
};

type BackendCallFn = <T = unknown>(
	endpoint: string,
	params?: Record<string, unknown>,
	tokenOverride?: string | null,
	signal?: AbortSignal,
) => Promise<T>;

type SharkeyScheduleListItem = {
	id: string;
	userId: string;
	scheduledAt: string;
	note: {
		createdAt?: string;
		text?: string;
		cw?: string | null;
		fileIds?: string[];
		files?: Misskey.entities.DriveFile[];
		visibility?: Misskey.entities.Note['visibility'];
		localOnly?: boolean;
		visibleUsers?: Misskey.entities.UserLite[];
		user?: Misskey.entities.UserLite;
		reactionAcceptance?: Misskey.entities.Note['reactionAcceptance'];
		replyId?: string | null;
		reply?: Misskey.entities.Note | null;
		renoteId?: string | null;
		renote?: Misskey.entities.Note | null;
		channelId?: string | null;
		channel?: Misskey.entities.Channel | string | null;
		poll?: {
			multiple: boolean;
			expiresAt: string | null;
			choices: Array<{ text: string } | string>;
		};
	};
};

let lastGeneratedMs = 0;
let seqInMs = 0;

function genLocalDraftId(): string {
	const now = Date.now();
	if (now === lastGeneratedMs) {
		seqInMs += 1;
	} else {
		lastGeneratedMs = now;
		seqInMs = 0;
	}
	const tsPart = now.toString(36).padStart(9, '0');
	const seqPart = seqInMs.toString(36).padStart(3, '0');
	const randPart = Math.floor(Math.random() * 46656).toString(36).padStart(3, '0');
	return `ld_${tsPart}${seqPart}${randPart}`;
}

function hashTokenScope(token: string): string {
	let h = 0x811c9dc5;
	for (let i = 0; i < token.length; i++) {
		h ^= token.charCodeAt(i);
		h = Math.imul(h, 0x01000193);
	}
	return `tok_${(h >>> 0).toString(16)}`;
}

async function resolveAccountScope(tokenOverride?: string | null): Promise<{ scopeId: string; user: Misskey.entities.UserLite | null } | null> {
	const active = getAccount();
	if (!tokenOverride || (active && active.token === tokenOverride)) {
		if (!active?.id) return null;
		return { scopeId: active.id, user: active as unknown as Misskey.entities.UserLite };
	}
	try {
		const stored = await readStoredAccounts(idbGet, host);
		const matched = stored.find((item) => item.token === tokenOverride);
		if (matched) {
			return { scopeId: matched.id, user: null };
		}
	} catch {
	}
	return { scopeId: hashTokenScope(tokenOverride), user: null };
}

function getDraftStoreKey(scopeId: string): string {
	return `pakki:noteDrafts:${host}:${scopeId}`;
}

function getChannelMuteStoreKey(scopeId: string): string {
	return `pakki:mutedChannels:${host}:${scopeId}`;
}

async function readDraftRecords(scopeId: string): Promise<StoredDraftRecord[]> {
	const raw = await idbGet(getDraftStoreKey(scopeId));
	if (!Array.isArray(raw)) return [];
	return raw.filter((item): item is StoredDraftRecord => Boolean(item && typeof item === 'object' && typeof (item as StoredDraftRecord).id === 'string'));
}

async function writeDraftRecordsVerified(scopeId: string, records: StoredDraftRecord[], mustContainId?: string): Promise<void> {
	if (records.length > LOCAL_NOTE_DRAFT_LIMIT) {
		throw new Error(`Note draft limit (${LOCAL_NOTE_DRAFT_LIMIT}) reached`);
	}
	await idbSet(getDraftStoreKey(scopeId), records);
	if (mustContainId) {
		const persisted = await readDraftRecords(scopeId);
		if (!persisted.some((r) => r.id === mustContainId)) {
			throw new Error('Failed to persist local note draft');
		}
	}
}

function makeFallbackUser(userId: string, user: Misskey.entities.UserLite | null): Misskey.entities.UserLite {
	if (user) return user;
	return {
		id: userId,
		name: null,
		username: 'me',
		host: null,
		avatarUrl: '',
		avatarBlurhash: null,
		avatarDecorations: [],
		isBot: false,
		isCat: false,
		emojis: {},
		onlineStatus: 'unknown',
	} as unknown as Misskey.entities.UserLite;
}

function extractScheduleChannelId(note: SharkeyScheduleListItem['note'] | undefined): string | null {
	if (!note) return null;
	if (typeof note.channelId === 'string' && note.channelId.length > 0) return note.channelId;
	if (typeof note.channel === 'string' && note.channel.length > 0) return note.channel;
	if (note.channel && typeof note.channel === 'object' && typeof note.channel.id === 'string') return note.channel.id;
	return null;
}

async function hydrateDraftRecord(
	rec: StoredDraftRecord,
	fallbackUser: Misskey.entities.UserLite,
	callBackend: BackendCallFn,
	tokenOverride?: string | null,
): Promise<Misskey.entities.NoteDraft> {
	const [files, reply, renote, channel] = await Promise.all([
		rec.fileIds.length > 0
			? Promise.all(rec.fileIds.map((fileId) => callBackend<Misskey.entities.DriveFile>('drive/files/show', { fileId }, tokenOverride).catch(() => null)))
				.then((list) => list.filter((f): f is Misskey.entities.DriveFile => f != null))
			: Promise.resolve([] as Misskey.entities.DriveFile[]),
		rec.replyId
			? callBackend<Misskey.entities.Note>('notes/show', { noteId: rec.replyId }, tokenOverride).catch(() => null)
			: Promise.resolve(null),
		rec.renoteId
			? callBackend<Misskey.entities.Note>('notes/show', { noteId: rec.renoteId }, tokenOverride).catch(() => null)
			: Promise.resolve(null),
		rec.channelId
			? callBackend<Misskey.entities.Channel>('channels/show', { channelId: rec.channelId }, tokenOverride).catch(() => null)
			: Promise.resolve(null),
	]);

	return {
		id: rec.id,
		createdAt: rec.createdAt,
		updatedAt: rec.updatedAt,
		userId: rec.userId,
		user: fallbackUser,
		text: rec.text,
		cw: rec.cw,
		visibility: rec.visibility,
		localOnly: rec.localOnly,
		reactionAcceptance: rec.reactionAcceptance,
		visibleUserIds: rec.visibleUserIds,
		fileIds: rec.fileIds,
		files,
		hashtag: rec.hashtag,
		poll: rec.poll,
		replyId: rec.replyId,
		reply,
		renoteId: rec.renoteId,
		renote,
		channelId: rec.channelId,
		channel,
		scheduledAt: rec.scheduledAt,
		isActuallyScheduled: false,
	};
}

async function mapScheduleItemToNoteDraft(
	item: SharkeyScheduleListItem,
	fallbackUser: Misskey.entities.UserLite,
	callBackend: BackendCallFn,
	tokenOverride?: string | null,
): Promise<Misskey.entities.NoteDraft> {
	const scheduledMs = Date.parse(item.scheduledAt);
	const rawChoices = item.note?.poll?.choices ?? [];
	const channelId = extractScheduleChannelId(item.note);
	const inlineChannel = item.note?.channel && typeof item.note.channel === 'object'
		? item.note.channel
		: null;
	const channel = inlineChannel ?? (channelId
		? await callBackend<Misskey.entities.Channel>('channels/show', { channelId }, tokenOverride).catch(() => null)
		: null);

	return {
		id: `${SCHEDULE_ID_PREFIX}${item.id}`,
		createdAt: item.note?.createdAt ?? item.scheduledAt,
		updatedAt: item.scheduledAt,
		userId: item.userId,
		user: item.note?.user ?? fallbackUser,
		text: item.note?.text && item.note.text.length > 0 ? item.note.text : null,
		cw: item.note?.cw ?? null,
		visibility: item.note?.visibility ?? 'public',
		localOnly: Boolean(item.note?.localOnly),
		reactionAcceptance: item.note?.reactionAcceptance ?? null,
		visibleUserIds: Array.isArray(item.note?.visibleUsers) ? item.note.visibleUsers.map((u) => u.id) : [],
		fileIds: item.note?.fileIds ?? [],
		files: item.note?.files ?? [],
		hashtag: null,
		poll: item.note?.poll
			? {
				choices: rawChoices.map((c) => (typeof c === 'string' ? c : c.text)),
				multiple: Boolean(item.note.poll.multiple),
				expiresAt: item.note.poll.expiresAt ? Date.parse(item.note.poll.expiresAt) : null,
				expiredAfter: null,
			}
			: null,
		replyId: item.note?.replyId ?? null,
		reply: item.note?.reply ?? null,
		renoteId: item.note?.renoteId ?? null,
		renote: item.note?.renote ?? null,
		channelId,
		channel,
		scheduledAt: Number.isFinite(scheduledMs) ? scheduledMs : null,
		isActuallyScheduled: true,
	};
}

async function findScheduledItemById(
	noteId: string,
	callBackend: BackendCallFn,
	tokenOverride?: string | null,
	signal?: AbortSignal,
): Promise<SharkeyScheduleListItem | null> {
	let untilId: string | undefined;
	for (let page = 0; page < MAX_SCHEDULE_LOOKUP_PAGES; page++) {
		const rows = await callBackend<SharkeyScheduleListItem[]>(
			'notes/schedule/list',
			{ limit: 100, ...(untilId ? { untilId } : {}) },
			tokenOverride,
			signal,
		);
		if (!Array.isArray(rows) || rows.length === 0) return null;
		const matched = rows.find((item) => item.id === noteId);
		if (matched) return matched;
		if (rows.length < 100) return null;
		const nextUntilId = rows[rows.length - 1]?.id;
		if (!nextUntilId || nextUntilId === untilId) return null;
		untilId = nextUntilId;
	}
	return null;
}

function mergeHashtagsIntoScheduledText(text: string | null | undefined, hashtag: string | null | undefined): string | null {
	const base = text ?? '';
	const rawTags = (hashtag ?? '').trim();
	if (!rawTags) return base.length > 0 ? base : null;
	const normalized = rawTags
		.split(/\s+/)
		.filter(Boolean)
		.map((t) => (t.startsWith('#') ? t : `#${t}`))
		.join(' ');
	if (!normalized) return base.length > 0 ? base : null;
	if (!base) return normalized;
	const lines = base.split('\n');
	const lastIdx = lines.length - 1;
	lines[lastIdx] = lines[lastIdx]!.trim() === ''
		? `${lines[lastIdx]}${normalized}`
		: `${lines[lastIdx]} ${normalized}`;
	return lines.join('\n');
}

export function isInterceptedCompatEndpoint(endpoint: string): boolean {
	return endpoint === 'notes/drafts/count'
		|| endpoint === 'notes/drafts/list'
		|| endpoint === 'notes/drafts/create'
		|| endpoint === 'notes/drafts/update'
		|| endpoint === 'notes/drafts/delete'
		|| endpoint === 'channels/mute/create'
		|| endpoint === 'channels/mute/delete';
}

export async function enrichChannelMuteStateIfNeeded(
	endpoint: string,
	data: unknown,
	tokenOverride?: string | null,
): Promise<void> {
	if (!data || typeof data !== 'object') return;
	if (!endpoint.startsWith('channels/')) return;
	const scope = await resolveAccountScope(tokenOverride);
	if (!scope) return;
	const rawMap = await idbGet(getChannelMuteStoreKey(scope.scopeId)) as Record<string, number | null> | undefined;
	if (!rawMap || typeof rawMap !== 'object') return;
	const now = Date.now();

	const applyToChannel = (item: Record<string, unknown>) => {
		if (typeof item.id !== 'string' || typeof item.isMuting === 'boolean') return;
		if (!Object.prototype.hasOwnProperty.call(rawMap, item.id)) {
			item.isMuting = false;
			return;
		}
		const exp = rawMap[item.id];
		item.isMuting = exp == null || exp > now;
	};

	if (Array.isArray(data)) {
		for (const entry of data) {
			if (entry && typeof entry === 'object') applyToChannel(entry as Record<string, unknown>);
		}
	} else {
		applyToChannel(data as Record<string, unknown>);
	}
}

export async function handleInterceptedCompatEndpoint<T = unknown>(
	endpoint: string,
	params: Record<string, unknown>,
	callBackend: BackendCallFn,
	tokenOverride?: string | null,
	signal?: AbortSignal,
): Promise<T> {
	const scope = await resolveAccountScope(tokenOverride);
	if (!scope) {
		if (endpoint === 'notes/drafts/count') return 0 as T;
		if (endpoint === 'notes/drafts/list') return [] as unknown as T;
		if (endpoint === 'channels/mute/create' || endpoint === 'channels/mute/delete' || endpoint === 'notes/drafts/delete') {
			return undefined as T;
		}
		throw new Error('Authentication required');
	}
	const fallbackUser = makeFallbackUser(scope.scopeId, scope.user);

	if (endpoint === 'channels/mute/create' || endpoint === 'channels/mute/delete') {
		const channelId = typeof params.channelId === 'string' ? params.channelId : null;
		if (channelId) {
			const key = getChannelMuteStoreKey(scope.scopeId);
			const existing = (await idbGet(key) as Record<string, number | null> | undefined) ?? {};
			const next = { ...existing };
			if (endpoint === 'channels/mute/create') {
				next[channelId] = typeof params.expiresAt === 'number' ? params.expiresAt : null;
			} else {
				delete next[channelId];
			}
			await idbSet(key, next);
		}
		return undefined as T;
	}

	if (endpoint === 'notes/drafts/count') {
		const [localRecords, scheduledItems] = await Promise.all([
			readDraftRecords(scope.scopeId),
			callBackend<SharkeyScheduleListItem[]>('notes/schedule/list', { limit: 100 }, tokenOverride, signal).catch(() => []),
		]);
		return (localRecords.length + (Array.isArray(scheduledItems) ? scheduledItems.length : 0)) as T;
	}

	if (endpoint === 'notes/drafts/list') {
		const limit = typeof params.limit === 'number' && params.limit > 0 ? params.limit : 10;
		const untilId = typeof params.untilId === 'string' ? params.untilId : undefined;

		if (params.scheduled === true) {
			const realUntilId = untilId?.startsWith(SCHEDULE_ID_PREFIX) ? untilId.slice(SCHEDULE_ID_PREFIX.length) : untilId;
			const rows = await callBackend<SharkeyScheduleListItem[]>(
				'notes/schedule/list',
				{ limit, ...(realUntilId ? { untilId: realUntilId } : {}) },
				tokenOverride,
				signal,
			);
			const list = Array.isArray(rows)
				? await Promise.all(rows.map((row) => mapScheduleItemToNoteDraft(row, fallbackUser, callBackend, tokenOverride)))
				: [];
			return list as unknown as T;
		}

		const records = await readDraftRecords(scope.scopeId);
		let startIdx = 0;
		if (untilId) {
			const foundIdx = records.findIndex((r) => r.id === untilId);
			startIdx = foundIdx >= 0 ? foundIdx + 1 : records.length;
		}
		const page = records.slice(startIdx, startIdx + limit);
		const hydrated = await Promise.all(page.map((rec) => hydrateDraftRecord(rec, fallbackUser, callBackend, tokenOverride)));
		return hydrated as unknown as T;
	}

	if (endpoint === 'notes/drafts/delete') {
		const draftId = typeof params.draftId === 'string' ? params.draftId : '';
		if (draftId.startsWith(SCHEDULE_ID_PREFIX)) {
			const noteId = draftId.slice(SCHEDULE_ID_PREFIX.length);
			await callBackend('notes/schedule/delete', { noteId }, tokenOverride, signal);
			return undefined as T;
		}
		const records = await readDraftRecords(scope.scopeId);
		await writeDraftRecordsVerified(scope.scopeId, records.filter((r) => r.id !== draftId));
		return undefined as T;
	}

	if (endpoint === 'notes/drafts/create' || endpoint === 'notes/drafts/update') {
		const draftId = typeof params.draftId === 'string' ? params.draftId : null;
		const isActuallyScheduled = params.isActuallyScheduled === true;
		const scheduledAt = typeof params.scheduledAt === 'number' ? params.scheduledAt : null;

		// Case 1: Cancel an existing server-side scheduled note back into local IndexedDB drafts
		if (endpoint === 'notes/drafts/update' && draftId?.startsWith(SCHEDULE_ID_PREFIX) && !isActuallyScheduled) {
			const noteId = draftId.slice(SCHEDULE_ID_PREFIX.length);
			const records = await readDraftRecords(scope.scopeId);
			if (records.length >= LOCAL_NOTE_DRAFT_LIMIT) {
				throw new Error(`Note draft limit (${LOCAL_NOTE_DRAFT_LIMIT}) reached`);
			}
			const target = await findScheduledItemById(noteId, callBackend, tokenOverride, signal);
			if (!target) {
				throw new Error('Scheduled note not found');
			}

			const nowIso = new Date().toISOString();
			const converted: StoredDraftRecord = {
				id: genLocalDraftId(),
				createdAt: nowIso,
				updatedAt: nowIso,
				userId: scope.scopeId,
				text: target.note?.text && target.note.text.length > 0 ? target.note.text : null,
				cw: target.note?.cw ?? null,
				visibility: target.note?.visibility ?? 'public',
				localOnly: Boolean(target.note?.localOnly),
				reactionAcceptance: target.note?.reactionAcceptance ?? null,
				visibleUserIds: Array.isArray(target.note?.visibleUsers) ? target.note.visibleUsers.map((u) => u.id) : [],
				fileIds: target.note?.fileIds ?? [],
				hashtag: null,
				poll: target.note?.poll
					? {
						choices: target.note.poll.choices.map((c) => (typeof c === 'string' ? c : c.text)),
						multiple: Boolean(target.note.poll.multiple),
						expiresAt: target.note.poll.expiresAt ? Date.parse(target.note.poll.expiresAt) : null,
						expiredAfter: null,
					}
					: null,
				replyId: target.note?.replyId ?? null,
				renoteId: target.note?.renoteId ?? null,
				channelId: extractScheduleChannelId(target.note),
				scheduledAt: null,
			};

			// Persist and verify local draft BEFORE deleting server schedule so content can never be lost
			await writeDraftRecordsVerified(scope.scopeId, [converted, ...records], converted.id);
			try {
				await callBackend('notes/schedule/delete', { noteId }, tokenOverride, signal);
			} catch (err) {
				const stillOnServer = await findScheduledItemById(noteId, callBackend, tokenOverride)
					.then((found) => found != null)
					.catch(() => false);
				if (stillOnServer) {
					const current = await readDraftRecords(scope.scopeId).catch(() => null);
					if (current) {
						await idbSet(getDraftStoreKey(scope.scopeId), current.filter((r) => r.id !== converted.id)).catch(() => {});
					}
				}
				throw err;
			}
			const hydrated = await hydrateDraftRecord(converted, fallbackUser, callBackend, tokenOverride);
			return { updatedDraft: hydrated } as unknown as T;
		}

		// Case 2: Submit a real scheduled post to Sharkey's notes/schedule/create
		if (isActuallyScheduled && scheduledAt != null) {
			const fileIds = Array.isArray(params.fileIds)
				? params.fileIds.filter((id): id is string => typeof id === 'string')
				: [];
			const visibleUserIds = Array.isArray(params.visibleUserIds)
				? params.visibleUserIds.filter((id): id is string => typeof id === 'string')
				: [];
			const mergedText = mergeHashtagsIntoScheduledText(
				typeof params.text === 'string' ? params.text : null,
				typeof params.hashtag === 'string' ? params.hashtag : null,
			);
			const cwRaw = typeof params.cw === 'string' && params.cw.trim().length > 0 ? params.cw.slice(0, 100) : null;
			const rawPoll = params.poll && typeof params.poll === 'object' ? (params.poll as StoredDraftRecord['poll']) : null;
			const localOnly = Boolean(params.localOnly);
			const channelId = typeof params.channelId === 'string' && params.channelId.length > 0 ? params.channelId : null;
			const oldScheduleId = draftId?.startsWith(SCHEDULE_ID_PREFIX)
				? draftId.slice(SCHEDULE_ID_PREFIX.length)
				: null;

			await callBackend('notes/schedule/create', {
				visibility: typeof params.visibility === 'string' ? params.visibility : 'public',
				...(visibleUserIds.length > 0 ? { visibleUserIds } : {}),
				cw: cwRaw,
				localOnly,
				reactionAcceptance: params.reactionAcceptance ?? null,
				replyId: typeof params.replyId === 'string' ? params.replyId : null,
				renoteId: typeof params.renoteId === 'string' ? params.renoteId : null,
				...(channelId ? { channelId } : {}),
				...(mergedText ? { text: mergedText } : {}),
				...(fileIds.length > 0 ? { fileIds } : {}),
				...(rawPoll ? {
					poll: {
						choices: rawPoll.choices.map((c) => c.slice(0, 50)),
						multiple: Boolean(rawPoll.multiple),
						expiresAt: rawPoll.expiresAt ?? null,
						...(rawPoll.expiredAfter != null ? { expiredAfter: rawPoll.expiredAfter } : {}),
					},
				} : {}),
				scheduleNote: {
					scheduledAt,
				},
			}, tokenOverride, signal);

			if (draftId) {
				if (oldScheduleId) {
					await callBackend('notes/schedule/delete', { noteId: oldScheduleId }, tokenOverride, signal);
				} else {
					const records = await readDraftRecords(scope.scopeId);
					await writeDraftRecordsVerified(scope.scopeId, records.filter((r) => r.id !== draftId));
				}
			}

			const recentRows = await callBackend<SharkeyScheduleListItem[]>('notes/schedule/list', { limit: 10 }, tokenOverride, signal).catch(() => []);
			const matchedRow = Array.isArray(recentRows)
				? (recentRows.find((r) => r.id !== oldScheduleId && Math.abs(Date.parse(r.scheduledAt) - scheduledAt) < 2000)
					?? recentRows.find((r) => r.id !== oldScheduleId))
				: undefined;
			if (matchedRow) {
				const mapped = await mapScheduleItemToNoteDraft(matchedRow, fallbackUser, callBackend, tokenOverride);
				return (endpoint === 'notes/drafts/create' ? { createdDraft: mapped } : { updatedDraft: mapped }) as unknown as T;
			}

			const nowIso = new Date().toISOString();
			const channel = channelId
				? await callBackend<Misskey.entities.Channel>('channels/show', { channelId }, tokenOverride).catch(() => null)
				: null;
			const synthetic: Misskey.entities.NoteDraft = {
				id: `${SCHEDULE_ID_PREFIX}${Date.now()}`,
				createdAt: nowIso,
				updatedAt: nowIso,
				userId: scope.scopeId,
				user: fallbackUser,
				text: mergedText,
				cw: cwRaw,
				visibility: (typeof params.visibility === 'string' ? params.visibility : 'public') as Misskey.entities.Note['visibility'],
				localOnly,
				reactionAcceptance: (params.reactionAcceptance ?? null) as Misskey.entities.Note['reactionAcceptance'],
				visibleUserIds,
				fileIds,
				files: [],
				hashtag: null,
				poll: rawPoll,
				replyId: typeof params.replyId === 'string' ? params.replyId : null,
				reply: null,
				renoteId: typeof params.renoteId === 'string' ? params.renoteId : null,
				renote: null,
				channelId,
				channel,
				scheduledAt,
				isActuallyScheduled: true,
			};
			return (endpoint === 'notes/drafts/create' ? { createdDraft: synthetic } : { updatedDraft: synthetic }) as unknown as T;
		}

		// Case 3: Account-isolated local IndexedDB draft create or update
		const records = await readDraftRecords(scope.scopeId);
		const nowIso = new Date().toISOString();
		const existingIdx = draftId ? records.findIndex((r) => r.id === draftId) : -1;
		const existing = existingIdx >= 0 ? records[existingIdx] : null;
		if (!existing && records.length >= LOCAL_NOTE_DRAFT_LIMIT) {
			throw new Error(`Note draft limit (${LOCAL_NOTE_DRAFT_LIMIT}) reached`);
		}

		const nextRecord: StoredDraftRecord = {
			id: existing?.id ?? genLocalDraftId(),
			createdAt: existing?.createdAt ?? nowIso,
			updatedAt: nowIso,
			userId: scope.scopeId,
			text: params.text !== undefined
				? (typeof params.text === 'string' && params.text.length > 0 ? params.text : null)
				: (existing?.text ?? null),
			cw: params.cw !== undefined
				? (typeof params.cw === 'string' && params.cw.length > 0 ? params.cw : null)
				: (existing?.cw ?? null),
			visibility: (typeof params.visibility === 'string' ? params.visibility : (existing?.visibility ?? 'public')) as Misskey.entities.Note['visibility'],
			localOnly: params.localOnly !== undefined ? Boolean(params.localOnly) : (existing?.localOnly ?? false),
			reactionAcceptance: (params.reactionAcceptance !== undefined ? params.reactionAcceptance : (existing?.reactionAcceptance ?? null)) as Misskey.entities.Note['reactionAcceptance'],
			visibleUserIds: Array.isArray(params.visibleUserIds)
				? params.visibleUserIds.filter((id): id is string => typeof id === 'string')
				: (existing?.visibleUserIds ?? []),
			fileIds: Array.isArray(params.fileIds)
				? params.fileIds.filter((id): id is string => typeof id === 'string')
				: (existing?.fileIds ?? []),
			hashtag: params.hashtag !== undefined
				? (typeof params.hashtag === 'string' && params.hashtag.length > 0 ? params.hashtag : null)
				: (existing?.hashtag ?? null),
			poll: params.poll !== undefined
				? (params.poll && typeof params.poll === 'object' ? (params.poll as StoredDraftRecord['poll']) : null)
				: (existing?.poll ?? null),
			replyId: params.replyId !== undefined
				? (typeof params.replyId === 'string' ? params.replyId : null)
				: (existing?.replyId ?? null),
			renoteId: params.renoteId !== undefined
				? (typeof params.renoteId === 'string' ? params.renoteId : null)
				: (existing?.renoteId ?? null),
			channelId: params.channelId !== undefined
				? (typeof params.channelId === 'string' ? params.channelId : null)
				: (existing?.channelId ?? null),
			scheduledAt: params.scheduledAt !== undefined
				? (typeof params.scheduledAt === 'number' ? params.scheduledAt : null)
				: (existing?.scheduledAt ?? null),
		};

		const nextList = [nextRecord, ...records.filter((r) => r.id !== nextRecord.id)];
		await writeDraftRecordsVerified(scope.scopeId, nextList, nextRecord.id);
		const hydrated = await hydrateDraftRecord(nextRecord, fallbackUser, callBackend, tokenOverride);
		return (endpoint === 'notes/drafts/create' ? { createdDraft: hydrated } : { updatedDraft: hydrated }) as unknown as T;
	}

	throw new Error(`Unsupported compat endpoint: ${endpoint}`);
}
