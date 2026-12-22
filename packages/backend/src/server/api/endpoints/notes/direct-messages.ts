/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Brackets } from 'typeorm';
import { Inject, Injectable, Optional } from '@nestjs/common';
import type { NotesRepository } from '@/models/_.js';
import type { MiUser } from '@/models/User.js';
import { Endpoint } from '@/server/api/endpoint-base.js';
import { QueryService } from '@/core/QueryService.js';
import { NoteEntityService } from '@/core/entities/NoteEntityService.js';
import { GetterService } from '@/server/api/GetterService.js';
import { ChatService } from '@/core/ChatService.js';
import { IdService } from '@/core/IdService.js';
import { DI } from '@/di-symbols.js';
import { sqlLikeEscape } from '@/misc/sql-like-escape.js';
import { ApiError } from '@/server/api/error.js';

const CANONICAL_PARTICIPANTS_SQL = 'ARRAY(SELECT DISTINCT pid::text FROM unnest(array_append("note"."visibleUserIds", "note"."userId")) AS pid ORDER BY pid::text)';

export const meta = {
	tags: ['notes'],

	requireCredential: true,
	kind: 'read:account',

	res: {
		type: 'array',
		optional: false, nullable: false,
		items: {
			type: 'object',
			optional: false, nullable: false,
			ref: 'Note',
		},
	},

	errors: {
		noSuchUser: {
			message: 'No such user.',
			code: 'NO_SUCH_USER',
			id: 'd2413be9-e44d-4da4-88d9-f4632047caf2',
		},
	},
} as const;

export const paramDef = {
	type: 'object',
	properties: {
		limit: { type: 'integer', minimum: 1, maximum: 100, default: 20 },
		sinceId: { type: 'string', format: 'misskey:id' },
		untilId: { type: 'string', format: 'misskey:id' },
		sinceDate: { type: 'integer' },
		untilDate: { type: 'integer' },
		userId: { type: 'string', format: 'misskey:id' },
		participantIds: {
			type: 'array',
			uniqueItems: true,
			minItems: 1,
			maxItems: 50,
			items: { type: 'string', format: 'misskey:id' },
		},
		history: { type: 'boolean', default: false },
		receivedOnly: { type: 'boolean', default: false },
		query: { type: 'string', minLength: 1, maxLength: 256 },
	},
	required: [],
} as const;

@Injectable()
export default class extends Endpoint<typeof meta, typeof paramDef> { // eslint-disable-line import/no-default-export
	constructor(
		@Inject(DI.notesRepository)
		private notesRepository: NotesRepository,

		private queryService: QueryService,
		private noteEntityService: NoteEntityService,
		private getterService: GetterService,
		private idService: IdService,
		@Optional()
		private chatService?: ChatService,
	) {
		super(meta, paramDef, async (ps, me) => {
			if (ps.participantIds != null) {
				return await this.fetchParticipantsConversation(ps, me);
			}
			if (ps.userId != null) {
				return await this.fetchConversation(ps, me);
			}
			if (ps.history) {
				return await this.fetchHistory(ps.limit, me);
			}
			return await this.fetchDirectMessageNotes(ps, me);
		});
	}

	private resolvePaginationQuery(ps: {
		sinceId?: string;
		untilId?: string;
		sinceDate?: number;
		untilDate?: number;
	}) {
		const untilId = ps.untilId ?? (ps.untilDate ? this.idService.gen(ps.untilDate) : undefined);
		const sinceId = ps.sinceId ?? (ps.sinceDate ? this.idService.gen(ps.sinceDate) : undefined);
		return this.queryService.makePaginationQuery(
			this.notesRepository.createQueryBuilder('note'),
			sinceId,
			untilId,
		);
	}

	private applyNoteJoins(query: ReturnType<NotesRepository['createQueryBuilder']>, selectAll: boolean) {
		if (selectAll) {
			return query
				.innerJoinAndSelect('note.user', 'user')
				.leftJoinAndSelect('note.reply', 'reply')
				.leftJoinAndSelect('note.renote', 'renote')
				.leftJoinAndSelect('reply.user', 'replyUser')
				.leftJoinAndSelect('renote.user', 'renoteUser');
		}
		return query
			.innerJoin('note.user', 'user')
			.leftJoin('note.reply', 'reply')
			.leftJoin('note.renote', 'renote')
			.leftJoin('reply.user', 'replyUser')
			.leftJoin('renote.user', 'renoteUser');
	}

	private applyDirectMessageFilter(query: ReturnType<NotesRepository['createQueryBuilder']>, me: Pick<MiUser, 'id'>) {
		return query
			.andWhere('note.visibility = \'specified\'')
			.andWhere('note.channelId IS NULL')
			.andWhere(new Brackets(qb => {
				qb
					.where('note.userId = :meId')
					.orWhere(':meIdAsList <@ note.visibleUserIds');
			}))
			.andWhere('cardinality(array_remove(note.visibleUserIds, note.userId)) >= 1')
			.setParameter('meId', me.id)
			.setParameter('meIdAsList', [me.id]);
	}

	private applyBaseNoteFilters(query: ReturnType<NotesRepository['createQueryBuilder']>, me: MiUser, excludeUserFromMute?: string) {
		this.queryService.generateVisibilityQuery(query, me);
		this.queryService.generateBlockedHostQueryForNote(query);
		this.queryService.generateSuspendedUserQueryForNote(query);
		this.queryService.generateSilencedUserQueryForNotes(query, me);
		if (!excludeUserFromMute) {
			this.queryService.generateMutedUserQueryForNotes(query, me);
		}
		this.queryService.generateBlockedUserQueryForNotes(query, me);
		this.queryService.generateMutedNoteThreadQuery(query, me);
	}

	private async fetchConversation(ps: {
		userId?: string;
		query?: string;
		limit: number;
		sinceId?: string;
		untilId?: string;
		sinceDate?: number;
		untilDate?: number;
	}, me: MiUser) {
		const other = await this.getterService.getUser(ps.userId!).catch(err => {
			if (err.id === '15348ddd-432d-49c2-8a5a-8069753becff') throw new ApiError(meta.errors.noSuchUser);
			throw err;
		});

		const query = this.resolvePaginationQuery(ps);
		this.applyNoteJoins(query, true);

		query
			.andWhere('note.visibility = \'specified\'')
			.andWhere('note.channelId IS NULL')
			.andWhere('note.visibleUserIds <@ :pairIds', { pairIds: [me.id, other.id] })
			.andWhere(new Brackets(qb => {
				qb
					.where(new Brackets(outQb => {
						outQb
							.where('note.userId = :meId', { meId: me.id })
							.andWhere(':otherIdAsList <@ note.visibleUserIds', { otherIdAsList: [other.id] });
					}))
					.orWhere(new Brackets(inQb => {
						inQb
							.where('note.userId = :otherId', { otherId: other.id })
							.andWhere(':meIdAsList <@ note.visibleUserIds', { meIdAsList: [me.id] });
					}));
			}));

		this.applyBaseNoteFilters(query, me, other.id);

		const searchTerm = ps.query?.trim();
		if (searchTerm) {
			query.andWhere('note.text ILIKE :searchQuery', { searchQuery: `%${sqlLikeEscape(searchTerm)}%` });
		}

		const notes = await query.limit(ps.limit).getMany();
		await this.chatService?.readDirectMessage(me.id, `fed:${other.id}`);
		return await this.noteEntityService.packMany(notes, me);
	}

	private async fetchParticipantsConversation(ps: {
		participantIds?: readonly string[];
		query?: string;
		limit: number;
		sinceId?: string;
		untilId?: string;
		sinceDate?: number;
		untilDate?: number;
	}, me: MiUser) {
		const canonicalIds = [...new Set([me.id, ...(ps.participantIds ?? [])])].sort();
		if (canonicalIds.length < 2) {
			return [];
		}

		const query = this.resolvePaginationQuery(ps);
		this.applyNoteJoins(query, true);

		query
			.andWhere('note.visibility = \'specified\'')
			.andWhere('note.channelId IS NULL')
			.andWhere(new Brackets(qb => {
				qb
					.where('note.userId = :meId', { meId: me.id })
					.orWhere(':meIdAsList <@ note.visibleUserIds', { meIdAsList: [me.id] });
			}))
			.andWhere(`${CANONICAL_PARTICIPANTS_SQL} = :canonicalIds`, { canonicalIds });

		this.applyBaseNoteFilters(query, me);

		const searchTerm = ps.query?.trim();
		if (searchTerm) {
			query.andWhere('note.text ILIKE :searchQuery', { searchQuery: `%${sqlLikeEscape(searchTerm)}%` });
		}

		const notes = await query.limit(ps.limit).getMany();
		const otherIds = canonicalIds.filter(id => id !== me.id);
		const conversationKey = otherIds.length === 1 ? `fed:${otherIds[0]}` : `fedGroup:${canonicalIds.join(',')}`;
		await this.chatService?.readDirectMessage(me.id, conversationKey);
		return await this.noteEntityService.packMany(notes, me);
	}

	private async fetchHistory(limit: number, me: MiUser) {
		const latestQuery = this.notesRepository.createQueryBuilder('note');
		this.applyNoteJoins(latestQuery, false);
		this.applyDirectMessageFilter(latestQuery, me);
		this.applyBaseNoteFilters(latestQuery, me);

		const latestRows = await latestQuery
			.select('MAX(note.id)', 'latestId')
			.groupBy(CANONICAL_PARTICIPANTS_SQL)
			.orderBy('MAX(note.id)', 'DESC')
			.limit(limit)
			.getRawMany<{ latestId: string }>();

		const latestIds = latestRows.map(row => row.latestId).filter(Boolean);
		if (latestIds.length === 0) return [];

		const notesQuery = this.notesRepository.createQueryBuilder('note')
			.where('note.id IN (:...latestIds)', { latestIds })
			.orderBy('note.id', 'DESC');
		this.applyNoteJoins(notesQuery, true);

		const notes = await notesQuery.getMany();
		return await this.noteEntityService.packMany(notes, me);
	}

	private async fetchDirectMessageNotes(ps: {
		receivedOnly: boolean;
		query?: string;
		limit: number;
		sinceId?: string;
		untilId?: string;
		sinceDate?: number;
		untilDate?: number;
	}, me: MiUser) {
		const query = this.resolvePaginationQuery(ps);
		this.applyNoteJoins(query, true);
		this.applyDirectMessageFilter(query, me);
		if (ps.receivedOnly) query.andWhere('note.userId != :meId');
		this.applyBaseNoteFilters(query, me);

		const searchTerm = ps.query?.trim();
		if (searchTerm) {
			query.andWhere('note.text ILIKE :searchQuery', { searchQuery: `%${sqlLikeEscape(searchTerm)}%` });
		}

		const notes = await query.limit(ps.limit).getMany();
		return await this.noteEntityService.packMany(notes, me);
	}
}
