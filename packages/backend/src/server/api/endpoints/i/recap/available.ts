/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Injectable } from '@nestjs/common';
import { Endpoint } from '@/server/api/endpoint-base.js';
import { RecapService } from '@/core/RecapService.js';
import { p, s } from '@/misc/schema-dsl.js';

export const meta = {
	tags: ['account'],
	requireCredential: true,
	kind: 'read:account',
	res: s.obj({
		enabled: s.bool(),
		defaultYear: s.intN(),
		years: s.arr(s.int()),
		readyYears: s.arr(s.int()),
	}),
} as const;

export const paramDef = p.obj({}, []);

@Injectable()
export default class extends Endpoint<typeof meta, typeof paramDef> {
	constructor(service: RecapService) {
		super(meta, paramDef, async (ps, me) => {
			return await service.getAvailability(me);
		});
	}
}
