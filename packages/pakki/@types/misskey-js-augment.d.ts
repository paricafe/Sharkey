/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import type * as Misskey from 'misskey-js';

type _UserLite = Misskey.entities.UserLite;
type _Note = Misskey.entities.Note;
type _DriveFile = Misskey.entities.DriveFile;
type _Channel = Misskey.entities.Channel;

declare module 'misskey-js' {
	export namespace entities {
		export type NoteDraft = {
			id: string;
			updatedAt: string;
			createdAt: string;
			userId: string;
			user: _UserLite;
			text: string | null;
			cw: string | null;
			visibility: _Note['visibility'];
			localOnly: boolean;
			reactionAcceptance: _Note['reactionAcceptance'];
			visibleUserIds: string[];
			fileIds: string[];
			files?: _DriveFile[];
			hashtag: string | null;
			poll?: {
				choices: string[];
				multiple: boolean;
				expiresAt: number | null;
				expiredAfter: number | null;
			} | null;
			channelId?: string | null;
			channel?: _Channel | null;
			replyId: string | null;
			reply?: _Note | null;
			renoteId: string | null;
			renote?: _Note | null;
			scheduledAt?: number | null;
			isActuallyScheduled: boolean;
		};

		export type NotesDraftsCreateResponse = {
			createdDraft: NoteDraft;
		};

		export type NotesDraftsUpdateResponse = {
			updatedDraft: NoteDraft;
		};
	}
}
