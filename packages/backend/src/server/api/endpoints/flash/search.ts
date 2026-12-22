/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Brackets } from 'typeorm';
import { Inject, Injectable } from '@nestjs/common';
import { Endpoint } from '@/server/api/endpoint-base.js';
import type { FlashsRepository } from '@/models/_.js';
import { QueryService } from '@/core/QueryService.js';
import { FlashEntityService } from '@/core/entities/FlashEntityService.js';
import { DI } from '@/di-symbols.js';

export const meta = {
	tags: ['flash'],

	requireCredential: false,

	res: {
		type: 'array',
		optional: false, nullable: false,
		items: {
			type: 'object',
			optional: false, nullable: false,
			ref: 'Flash',
		},
	},

	limit: {
		duration: 1000 * 5,
		max: 10,
	},
} as const;

export const paramDef = {
	type: 'object',
	properties: {
		query: { type: 'string', minLength: 1, maxLength: 100 },
		sinceId: { type: 'string', format: 'misskey:id' },
		untilId: { type: 'string', format: 'misskey:id' },
		sinceDate: { type: 'integer' },
		untilDate: { type: 'integer' },
		offset: { type: 'integer', minimum: 0 },
		limit: { type: 'integer', minimum: 1, maximum: 100, default: 5 },
	},
	required: ['query'],
} as const;

@Injectable()
export default class extends Endpoint<typeof meta, typeof paramDef> { // eslint-disable-line import/no-default-export
	constructor(
		@Inject(DI.flashsRepository)
		private flashsRepository: FlashsRepository,

		private flashEntityService: FlashEntityService,
		private queryService: QueryService,
	) {
		super(meta, paramDef, async (ps, me) => {
			const escaped = ps.query.replace(/[\\%_]/g, '\\$&');
			const q = this.queryService.makePaginationQuery(
				this.flashsRepository.createQueryBuilder('flash'),
				ps.sinceId,
				ps.untilId,
				ps.sinceDate,
				ps.untilDate,
			)
				.andWhere('flash.visibility = :visibility', { visibility: 'public' })
				.andWhere(new Brackets(qb => {
					qb.where('flash.title ILIKE :q ESCAPE \'\\\'', { q: `%${escaped}%` })
						.orWhere('flash.summary ILIKE :q ESCAPE \'\\\'', { q: `%${escaped}%` });
				}));

			if (ps.offset) {
				q.skip(ps.offset);
			}

			const flashes = await q.take(ps.limit).getMany();
			return await this.flashEntityService.packMany(flashes, me);
		});
	}
}
