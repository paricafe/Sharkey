/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Injectable } from '@nestjs/common';
import { Endpoint } from '@/server/api/endpoint-base.js';
import ms from 'ms';
import { RecapService } from '@/core/RecapService.js';
import { p, s } from '@/misc/schema-dsl.js';
import { recapPayloadSchema } from '@/server/api/i-recap-schemas.js';

export const meta = {
	tags: ['account'],
	requireCredential: true,
	kind: 'read:account',
	limit: { duration: ms('1minute'), max: 20 },
	res: s.obj({
		status: s.en(['pending', 'ready', 'failed'] as const),
		year: s.int(),
		generatedAt: s.strN(),
		cutoffAt: s.strN(),
		canRefresh: s.bool(),
		recap: {
			...recapPayloadSchema,
			optional: false,
			nullable: true,
		},
	}),
} as const;

export const paramDef = p.obj({
	year: p.int({ minimum: 2015, maximum: 2100 }),
	tzOffsetMinutes: p.int({ minimum: -720, maximum: 840, default: 0 }),
	refresh: p.bool({ default: false }),
}, []);

@Injectable()
export default class extends Endpoint<typeof meta, typeof paramDef> {
	constructor(service: RecapService) {
		super(meta, paramDef, async (ps, me) => {
			return await service.getRecap(me, {
				year: ps.year,
				tzOffsetMinutes: ps.tzOffsetMinutes,
				refresh: ps.refresh,
			});
		});
	}
}
