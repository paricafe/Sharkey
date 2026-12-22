/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Injectable } from '@nestjs/common';
import { Endpoint } from '@/server/api/endpoint-base.js';
import { ClientUsageStatsService } from '@/core/ClientUsageStatsService.js';
import { p, s } from '@/misc/schema-dsl.js';

export const meta = {
	tags: ['admin', 'meta'],
	requireCredential: true,
	requireModerator: true,
	kind: 'read:admin:meta',
	res: (() => {
		const windowSchema = () => s.obj({
			ui: s.obj({
				total: s.int(),
				pakki: s.int(),
				classic: s.int(),
				both: s.int(),
			}),
			platform: s.obj({
				total: s.int(),
				web: s.int(),
				pwa: s.int(),
				app: s.int(),
				multi: s.int(),
				pakkiPwa: s.int(),
			}),
			device: s.obj({
				total: s.int(),
				pc: s.int(),
				mobile: s.int(),
				both: s.int(),
			}),
			clients: s.obj({
				pakkiWebPc: s.int(),
				pakkiWebMobile: s.int(),
				pakkiPwaPc: s.int(),
				pakkiPwaMobile: s.int(),
				classicWebPc: s.int(),
				classicWebMobile: s.int(),
				classicPwaPc: s.int(),
				classicPwaMobile: s.int(),
			}),
		});
		return s.obj({
			online: windowSchema(),
			dau: windowSchema(),
			wau: windowSchema(),
		});
	})(),
} as const;

export const paramDef = p.obj({}, []);

@Injectable()
export default class extends Endpoint<typeof meta, typeof paramDef> {
	constructor(service: ClientUsageStatsService) {
		super(meta, paramDef, async (ps, me) => {
			return await service.getStats();
		});
	}
}
