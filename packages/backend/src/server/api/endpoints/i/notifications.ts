/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { In } from 'typeorm';
import * as Redis from 'ioredis';
import { Inject, Injectable } from '@nestjs/common';
import type { NotesRepository } from '@/models/_.js';
import { FilterUnionByProperty, notificationTypes, obsoleteNotificationTypes } from '@/types.js';
import { Endpoint } from '@/server/api/endpoint-base.js';
import { NotificationEntityService } from '@/core/entities/NotificationEntityService.js';
import { NotificationService } from '@/core/NotificationService.js';
import { DI } from '@/di-symbols.js';
import { IdService } from '@/core/IdService.js';
import { MiNotification } from '@/models/Notification.js';
import { isDirectMessageNote } from '@/misc/is-direct-message-note.js';

export const meta = {
	tags: ['account', 'notifications'],

	requireCredential: true,

	limit: {
		duration: 30000,
		max: 30,
	},

	kind: 'read:notifications',

	res: {
		type: 'array',
		optional: false, nullable: false,
		items: {
			type: 'object',
			optional: false, nullable: false,
			ref: 'Notification',
		},
	},
} as const;

export const paramDef = {
	type: 'object',
	properties: {
		limit: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
		sinceId: { type: 'string', format: 'misskey:id' },
		untilId: { type: 'string', format: 'misskey:id' },
		markAsRead: { type: 'boolean', default: true },
		// 後方互換のため、廃止された通知タイプも受け付ける
		includeTypes: { type: 'array', items: {
			type: 'string', enum: [...notificationTypes, ...obsoleteNotificationTypes],
		} },
		excludeTypes: { type: 'array', items: {
			type: 'string', enum: [...notificationTypes, ...obsoleteNotificationTypes],
		} },
		excludeDirectMessages: { type: 'boolean', default: false },
	},
	required: [],
} as const;

@Injectable()
export default class extends Endpoint<typeof meta, typeof paramDef> { // eslint-disable-line import/no-default-export
	constructor(
		@Inject(DI.redis)
		private redisClient: Redis.Redis,

		@Inject(DI.notesRepository)
		private notesRepository: NotesRepository,

		private idService: IdService,
		private notificationEntityService: NotificationEntityService,
		private notificationService: NotificationService,
	) {
		super(meta, paramDef, async (ps, me) => {
			// includeTypes が空の場合はクエリしない
			if (ps.includeTypes && ps.includeTypes.length === 0) {
				return [];
			}
			// excludeTypes に全指定されている場合はクエリしない
			if (notificationTypes.every(type => ps.excludeTypes?.includes(type))) {
				return [];
			}

			const includeTypes = ps.includeTypes && ps.includeTypes.filter(type => !(obsoleteNotificationTypes).includes(type as any)) as typeof notificationTypes[number][];
			const excludeTypes = ps.excludeTypes && ps.excludeTypes.filter(type => !(obsoleteNotificationTypes).includes(type as any)) as typeof notificationTypes[number][];

			let notifications: MiNotification[];
			if (!ps.excludeDirectMessages) {
				notifications = await this.notificationService.getNotifications(me.id, {
					sinceId: ps.sinceId,
					untilId: ps.untilId,
					limit: ps.limit,
					includeTypes,
					excludeTypes,
				});
			} else {
				const ascending = Boolean(ps.sinceId && !ps.untilId);
				let cursorSince = ps.sinceId;
				let cursorUntil = ps.untilId;
				const fallbackBatchSize = Math.max(ps.limit, 64);
				const collected: MiNotification[] = [];
				const maxScans = 10;

				for (let scan = 0; scan < maxScans && collected.length < ps.limit; scan++) {
					const currentLimit = scan === 0 ? ps.limit : fallbackBatchSize;
					const batch = await this.notificationService.getNotifications(me.id, {
						sinceId: cursorSince,
						untilId: cursorUntil,
						limit: currentLimit,
						includeTypes,
						excludeTypes,
					});
					if (batch.length === 0) break;

					const untaggedNoteIds = [...new Set(
						batch
							.filter(n => (n as { isDirectMessage?: boolean }).isDirectMessage === undefined)
							.map(n => ('noteId' in n ? n.noteId : null))
							.filter((id): id is string => id != null),
					)];
					let dmNoteIds = new Set<string>();
					if (untaggedNoteIds.length > 0) {
						const notes = await this.notesRepository.find({
							where: { id: In(untaggedNoteIds) },
							select: { id: true, userId: true, visibility: true, visibleUserIds: true, channelId: true },
						});
						dmNoteIds = new Set(notes.filter(isDirectMessageNote).map(n => n.id));
					}

					for (const n of batch) {
						const taggedDm = (n as { isDirectMessage?: boolean }).isDirectMessage;
						if (taggedDm === true) continue;
						if (taggedDm === undefined && 'noteId' in n && n.noteId != null && dmNoteIds.has(n.noteId)) continue;
						collected.push(n);
						if (collected.length >= ps.limit) break;
					}
					if (batch.length < currentLimit) break;
					const lastId = batch[batch.length - 1].id;
					if (ascending) cursorSince = lastId;
					else cursorUntil = lastId;
				}
				notifications = collected;
			}

			// Mark all as read
			if (ps.markAsRead) {
				this.notificationService.readAllNotification(me.id);
			}

			return await this.notificationEntityService.packMany(notifications, me, { excludeDirectMessages: ps.excludeDirectMessages });
		});
	}
}
