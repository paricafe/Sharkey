/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Inject, Injectable } from '@nestjs/common';
import type { SelectQueryBuilder } from 'typeorm';
import type { Index, Meilisearch } from 'meilisearch';
import { DI } from '@/di-symbols.js';
import { type Config, FulltextSearchProvider } from '@/config.js';
import { bindThis } from '@/decorators.js';
import { MiNote } from '@/models/Note.js';
import type { NotesRepository } from '@/models/_.js';
import { MiUser } from '@/models/_.js';
import { sqlLikeEscape } from '@/misc/sql-like-escape.js';
import { excludeDirectMessages } from '@/misc/is-direct-message-note.js';
import { CacheService } from '@/core/CacheService.js';
import { QueryService } from '@/core/QueryService.js';
import { IdService } from '@/core/IdService.js';
import { LoggerService } from '@/core/LoggerService.js';
import { TimeService } from '@/global/TimeService.js';

type K = string;
type V = string | number | boolean;
type Q =
	{ op: '=' | '!='; k: K; v: V } |
	{ op: '>' | '<' | '>=' | '<='; k: K; v: number } |
	{ op: 'is null' | 'is not null'; k: K } |
	{ op: 'and' | 'or'; qs: Q[] } |
	{ op: 'not'; q: Q };

// Sync with consts.ts and const.ts
const fileTypes = {
	image: [
		'image/webp',
		'image/png',
		'image/jpeg',
		'image/avif',
		'image/apng',
		'image/gif',
		'image/bmp',
		'image/tiff',
		'image/x-icon',
	],
	video: [
		'video/mp4',
		'video/webm',
		'video/mpeg',
		'video/x-m4v',
		'video/ogg',
		'video/quicktime',
		'video/3gpp',
		'video/3gpp2',
		'video/x-matroska',
	],
	audio: [
		'audio/mpeg',
		'audio/flac',
		'audio/wav',
		'audio/aac',
		'audio/webm',
		'audio/opus',
		'audio/ogg',
		'audio/x-m4a',
		'audio/mp4',
		'audio/x-flac',
		'audio/vnd.wave',
		'audio/mod',
		'audio/s3m',
		'audio/xm',
		'audio/it',
		'audio/x-mod',
		'audio/x-s3m',
		'audio/x-xm',
		'audio/x-it',
	],
	// Keep in sync with frontend-shared/js/const.ts
	module: [
		'audio/mod',
		'audio/x-mod',
		'audio/s3m',
		'audio/x-s3m',
		'audio/xm',
		'audio/x-xm',
		'audio/it',
		'audio/x-it',
	],
	flash: [
		'application/x-shockwave-flash',
		'application/vnd.adobe.flash.movie',
	],
};

// Make sure to regenerate misskey-js and check search.note.vue after changing these
export const fileTypeCategories = ['image', 'video', 'audio', 'module', 'flash', null] as const;
export type FileTypeCategory = typeof fileTypeCategories[number];

export type SearchOpts = {
	userId?: MiNote['userId'] | null;
	channelId?: MiNote['channelId'] | null;
	host?: string | null;
	filetype?: FileTypeCategory;
	order?: string | null;
	rangeStartAt?: number | null;
	rangeEndAt?: number | null;
	disableMeili?: boolean | null;
	excludeDirectMessages?: boolean;
};

export type SearchPagination = {
	untilId?: MiNote['id'];
	sinceId?: MiNote['id'];
	limit: number;
};

const INITIAL_SEARCH_WINDOW_MS = 1000 * 60 * 60 * 24;
const SEARCH_WINDOW_GROWTH = 4;
const EARLIEST_SEARCH_WINDOW_TIME = 946_684_800_000; // 2000-01-01T00:00:00.000Z
const MAX_PGROONGA_SEARCH_BATCHES = 50;
const REPLY_LEADING_MENTION_PATTERN = '^[[:space:]]*(@[A-Za-z0-9_]([A-Za-z0-9_.-]*[A-Za-z0-9_])?(@[A-Za-z0-9_]([A-Za-z0-9_.-]*[A-Za-z0-9_])?(:[0-9]+)?)?([[:space:]]+|$))+';

export function isPgroongaQuerySyntaxError(err: unknown): boolean {
	if (err == null || typeof err !== 'object') return false;
	const message = 'message' in err && typeof err.message === 'string' ? err.message : '';
	const driverCode = 'driverError' in err && err.driverError != null && typeof err.driverError === 'object' && 'code' in err.driverError
		? String(err.driverError.code)
		: ('code' in err ? String(err.code) : '');
	return driverCode === '42601' || (/pgroonga/i.test(message) && /syntax|parse|unclosed|invalid/i.test(message));
}

function compileValue(value: V): string {
	if (typeof value === 'string') {
		return `'${value.replaceAll('\\', '\\\\').replaceAll('\'', '\\\'')}'`;
	} else if (typeof value === 'number' || typeof value === 'boolean') {
		return value.toString();
	}
	throw new Error('unrecognized value');
}

function compileQuery(q: Q): string {
	switch (q.op) {
		case '=':
		case '!=':
		case '>':
		case '<':
		case '>=':
		case '<=': return `(${q.k} ${q.op} ${compileValue(q.v)})`;
		case 'and': return q.qs.length === 0 ? '' : `(${q.qs.map(_q => compileQuery(_q)).join(' AND ')})`;
		case 'or': return q.qs.length === 0 ? '' : `(${q.qs.map(_q => compileQuery(_q)).join(' OR ')})`;
		case 'is null': return `(${q.k} IS NULL)`;
		case 'is not null': return `(${q.k} IS NOT NULL)`;
		case 'not': return `(NOT ${compileQuery(q.q)})`;
		default: throw new Error('unrecognized query operator');
	}
}

@Injectable()
export class SearchService {
	private readonly meilisearchIndexScope: 'local' | 'global' | string[] = 'local';
	private readonly meilisearchNoteIndex: Index | null = null;
	private readonly provider: FulltextSearchProvider;

	constructor(
		@Inject(DI.config)
		private config: Config,

		@Inject(DI.meilisearch)
		private meilisearch: Meilisearch | null,

		@Inject(DI.notesRepository)
		private notesRepository: NotesRepository,

		private cacheService: CacheService,
		private queryService: QueryService,
		private idService: IdService,
		private loggerService: LoggerService,
		private readonly timeService: TimeService,
	) {
		if (meilisearch) {
			this.meilisearchNoteIndex = meilisearch.index(`${this.config.meilisearch?.index}---notes`);
			this.meilisearchNoteIndex.updateSettings({
				searchableAttributes: [
					'text',
					'cw',
				],
				sortableAttributes: [
					'createdAt',
				],
				filterableAttributes: [
					'createdAt',
					'userId',
					'userHost',
					'channelId',
					'tags',
					'attachedFileTypes',
				],
				typoTolerance: {
					enabled: false,
				},
				pagination: {
					maxTotalHits: 10000,
				},
			});
		}

		if (this.config.meilisearch?.scope) {
			this.meilisearchIndexScope = this.config.meilisearch.scope;
		}

		this.provider = config.fulltextSearch?.provider ?? 'sqlLike';
		this.loggerService.getLogger('SearchService').info(`-- Provider: ${this.provider}`);
	}

	private joinNoteRelations(qb: SelectQueryBuilder<MiNote>) {
		return qb
			.innerJoinAndSelect('note.user', 'user')
			.leftJoinAndSelect('note.reply', 'reply')
			.leftJoinAndSelect('note.renote', 'renote')
			.leftJoinAndSelect('reply.user', 'replyUser')
			.leftJoinAndSelect('renote.user', 'renoteUser');
	}

	@bindThis
	public async indexNote(note: MiNote): Promise<void> {
		if (!this.meilisearch) return;
		if (note.text == null && note.cw == null) return;
		if (!['home', 'public'].includes(note.visibility)) return;

		switch (this.meilisearchIndexScope) {
			case 'global':
				break;

			case 'local':
				if (note.userHost == null) break;
				return;

			default: {
				if (note.userHost == null) break;
				if (this.meilisearchIndexScope.includes(note.userHost)) break;
				return;
			}
		}

		await this.meilisearchNoteIndex?.addDocuments([{
			id: note.id,
			createdAt: this.idService.parse(note.id).date.getTime(),
			userId: note.userId,
			userHost: note.userHost,
			channelId: note.channelId,
			cw: note.cw,
			text: note.text,
			tags: note.tags,
			attachedFileTypes: note.attachedFileTypes,
		}], {
			primaryKey: 'id',
		});
	}

	@bindThis
	public async unindexNote(note: MiNote): Promise<void> {
		if (!this.meilisearch) return;

		await this.meilisearchNoteIndex?.deleteDocument(note.id);
	}

	@bindThis
	public async searchNote(
		q: string,
		me: MiUser | null,
		opts: SearchOpts,
		pagination: SearchPagination,
	): Promise<MiNote[]> {
		switch (this.provider) {
			case 'sqlLike':
			case 'sqlPgroonga':
			case 'sqlTsvector': {
				return await this.searchNoteBySql(q, me, opts, pagination);
			}
			case 'meilisearch': {
				return await this.searchNoteByMeiliSearch(q, me, opts, pagination);
			}
			default: {
				// eslint-disable-next-line @typescript-eslint/no-unused-vars
				const typeCheck: never = this.provider;
				return [];
			}
		}
	}

	@bindThis
	private async searchNoteBySql(
		q: string,
		me: MiUser | null,
		opts: SearchOpts,
		pagination: SearchPagination,
	): Promise<MiNote[]> {
		const query = this.queryService.makePaginationQuery(
			this.notesRepository.createQueryBuilder('note'),
			pagination.sinceId,
			pagination.untilId,
		);

		if (opts.userId) {
			query.andWhere('note.userId = :userId', { userId: opts.userId });
		} else if (opts.channelId) {
			query.andWhere('note.channelId = :channelId', { channelId: opts.channelId });
		}

		if (opts.host) {
			if (opts.host === '.') {
				query.andWhere('note.userHost IS NULL');
			} else {
				query.andWhere('note.userHost = :host', { host: opts.host });
			}
		}

		if (opts.rangeStartAt != null) {
			query.andWhere('note.id > :rangeStartAt', { rangeStartAt: this.idService.gen(opts.rangeStartAt - 1) });
		}
		if (opts.rangeEndAt != null) {
			query.andWhere('note.id < :rangeEndAt', { rangeEndAt: this.idService.gen(opts.rangeEndAt + 1) });
		}

		if (opts.filetype) {
			query.andWhere('note."attachedFileTypes" && :types', { types: fileTypes[opts.filetype] });
		}

		let matches: SelectQueryBuilder<MiNote> | undefined;
		if (this.provider === 'sqlPgroonga') {
			matches = query.clone()
				.select('note.id', 'id')
				.orderBy()
				.andWhere('note_search_text(note.text, note.replyId) &@~ (:q, NULL, \'"IDX_note_search_text"\')::pgroonga_full_text_search_condition', { q });
		} else if (this.provider === 'sqlTsvector') {
			query.andWhere('note.tsvector_embedding @@ websearch_to_tsquery(:q)', { q });
		} else {
			query.andWhere(
				`LOWER(CASE WHEN note.replyId IS NULL THEN note.text ELSE regexp_replace(note.text, '${REPLY_LEADING_MENTION_PATTERN}', '') END) LIKE :q`,
				{ q: `%${sqlLikeEscape(q.toLowerCase())}%` },
			);
		}

		this.joinNoteRelations(query);
		this.queryService.generateVisibilityQuery(query, me);
		if (opts.excludeDirectMessages) excludeDirectMessages(query);
		this.queryService.generateBlockedHostQueryForNote(query);
		this.queryService.generateSuspendedUserQueryForNote(query);
		this.queryService.generateSilencedUserQueryForNotes(query, me);
		if (me) this.queryService.generateMutedUserQueryForNotes(query, me);
		if (me) this.queryService.generateBlockedUserQueryForNotes(query, me);

		return matches
			? await this.fetchPgroongaNotes(matches, query, opts, pagination)
			: await query.limit(pagination.limit).getMany();
	}

	@bindThis
	private async fetchPgroongaNotes(
		matches: SelectQueryBuilder<MiNote>,
		query: SelectQueryBuilder<MiNote>,
		opts: SearchOpts,
		pagination: SearchPagination,
	): Promise<MiNote[]> {
		const ascending = Boolean(pagination.sinceId && !pagination.untilId);
		const batchSize = Math.max(100, pagination.limit);
		const notes: MiNote[] = [];
		let cursor: MiNote['id'] | undefined;
		const now = this.timeService.now;
		const startId = ascending ? pagination.sinceId : pagination.untilId;
		let edge = startId != null ? this.idService.parse(startId).date.getTime() : now;
		if (!ascending && opts.rangeEndAt != null) edge = Math.min(edge, opts.rangeEndAt);
		if (ascending && opts.rangeStartAt != null) edge = Math.max(edge, opts.rangeStartAt);
		const floor = Math.max(opts.rangeStartAt ?? EARLIEST_SEARCH_WINDOW_TIME, EARLIEST_SEARCH_WINDOW_TIME);
		const ceiling = opts.rangeEndAt ?? now;
		let span = INITIAL_SEARCH_WINDOW_MS;
		let batches = 0;
		let probedRemaining = false;

		try {
			while (batches < MAX_PGROONGA_SEARCH_BATCHES) {
				const farTime = ascending ? edge + span : edge - span;
				const far = (ascending ? farTime >= ceiling : farTime <= floor) ? undefined : this.idService.gen(farTime);
				while (batches < MAX_PGROONGA_SEARCH_BATCHES) {
					batches++;
					const batchMatches = matches.clone();
					if (cursor != null) batchMatches.andWhere(`note.id ${ascending ? '>' : '<'} :searchCursor`, { searchCursor: cursor });
					if (far != null) batchMatches.andWhere(`note.id ${ascending ? '<=' : '>='} :searchWindow`, { searchWindow: far });

					const candidates = await this.notesRepository.manager.createQueryBuilder()
						.addCommonTableExpression(batchMatches, 'matched_note', { materialized: true })
						.select('matched_note.id', 'id')
						.from('matched_note', 'matched_note')
						.orderBy('matched_note.id', ascending ? 'ASC' : 'DESC')
						.limit(batchSize)
						.getRawMany<{ id: MiNote['id'] }>();

					if (candidates.length > 0) {
						notes.push(...await query.clone()
							.andWhere('note.id IN (:...searchResultIds)', { searchResultIds: candidates.map(n => n.id) })
							.limit(pagination.limit - notes.length)
							.getMany());
						if (notes.length >= pagination.limit) return notes;
					}
					if (candidates.length < batchSize) break;
					cursor = candidates[candidates.length - 1].id;
				}
				if (far == null) return notes;
				if (!probedRemaining && batches < MAX_PGROONGA_SEARCH_BATCHES) {
					probedRemaining = true;
					batches++;
					const probeLimit = batchSize + 1;
					const probeMatches = matches.clone()
						.andWhere(`note.id ${ascending ? '>' : '<'} :searchProbeCursor`, { searchProbeCursor: far })
						.limit(probeLimit);
					const probeCandidates = await this.notesRepository.manager.createQueryBuilder()
						.addCommonTableExpression(probeMatches, 'matched_note', { materialized: true })
						.select('matched_note.id', 'id')
						.from('matched_note', 'matched_note')
						.limit(probeLimit)
						.getRawMany<{ id: MiNote['id'] }>();

					if (probeCandidates.length <= batchSize) {
						if (probeCandidates.length > 0) {
							const sortedIds = probeCandidates
								.map(n => n.id)
								.sort((a, b) => (a > b ? 1 : a < b ? -1 : 0) * (ascending ? 1 : -1));
							notes.push(...await query.clone()
								.andWhere('note.id IN (:...searchResultIds)', { searchResultIds: sortedIds })
								.limit(pagination.limit - notes.length)
								.getMany());
						}
						return notes;
					}
				}
				cursor = far;
				edge = farTime;
				span *= SEARCH_WINDOW_GROWTH;
			}
			return notes;
		} catch (err) {
			if (isPgroongaQuerySyntaxError(err)) return [];
			throw err;
		}
	}

	@bindThis
	private async searchNoteByMeiliSearch(
		q: string,
		me: MiUser | null,
		opts: SearchOpts,
		pagination: SearchPagination,
	): Promise<MiNote[]> {
		if (!this.meilisearch || !this.meilisearchNoteIndex) {
			throw new Error('MeiliSearch is not available');
		}

		const filter: Q = {
			op: 'and',
			qs: [],
		};
		if (pagination.untilId) filter.qs.push({
			op: '<',
			k: 'createdAt',
			v: this.idService.parse(pagination.untilId).date.getTime(),
		});
		if (opts.rangeEndAt != null) filter.qs.push({
			op: '<=',
			k: 'createdAt',
			v: opts.rangeEndAt,
		});
		if (pagination.sinceId) filter.qs.push({
			op: '>',
			k: 'createdAt',
			v: this.idService.parse(pagination.sinceId).date.getTime(),
		});
		if (opts.rangeStartAt != null) filter.qs.push({
			op: '>=',
			k: 'createdAt',
			v: opts.rangeStartAt,
		});
		if (opts.userId) filter.qs.push({ op: '=', k: 'userId', v: opts.userId });
		if (opts.channelId) filter.qs.push({ op: '=', k: 'channelId', v: opts.channelId });
		if (opts.host) {
			if (opts.host === '.') {
				filter.qs.push({ op: 'is null', k: 'userHost' });
			} else {
				filter.qs.push({ op: '=', k: 'userHost', v: opts.host });
			}
		}

		if (opts.filetype) {
			const filters = fileTypes[opts.filetype].map(mime => ({ op: '=' as const, k: 'attachedFileTypes', v: mime }));
			filter.qs.push({ op: 'or', qs: filters });
		}

		const res = await this.meilisearchNoteIndex.search(q, {
			sort: [`createdAt:${opts.order ? opts.order : 'desc'}`],
			matchingStrategy: 'all',
			attributesToRetrieve: ['id', 'createdAt'],
			filter: compileQuery(filter),
			limit: pagination.limit,
		});
		if (res.hits.length === 0) {
			return [];
		}

		const query = this.joinNoteRelations(this.notesRepository.createQueryBuilder('note'));

		query.where('note.id IN (:...noteIds)', { noteIds: res.hits.map(x => x.id) });

		this.queryService.generateVisibilityQuery(query, me);
		if (opts.excludeDirectMessages) excludeDirectMessages(query);
		this.queryService.generateBlockedHostQueryForNote(query);
		this.queryService.generateSuspendedUserQueryForNote(query);
		this.queryService.generateSilencedUserQueryForNotes(query, me);

		if (me) {
			this.queryService.generateBlockedUserQueryForNotes(query, me);
			this.queryService.generateMutedUserQueryForNotes(query, me);
		}

		const notes = await query.getMany();

		return notes.sort((a, b) => a.id > b.id ? -1 : 1);
	}
}
