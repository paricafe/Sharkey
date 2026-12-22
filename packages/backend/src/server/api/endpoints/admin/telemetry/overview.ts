/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Injectable } from '@nestjs/common';
import { Endpoint } from '@/server/api/endpoint-base.js';
import { ClientTelemetryService } from '@/core/telemetry/ClientTelemetryService.js';
import { s } from '@/misc/schema-dsl.js';
import { rangeParam, clientFilterParam, platformFilterParam, netClassFilterParam, versionFilterParam, headlineSchema, hardwareProfileSchema, budgetsSchema } from '@/server/api/admin-telemetry-schemas.js';

export const meta = {
	tags: ['admin', 'meta'],
	requireCredential: true,
	requireAdmin: true,
	kind: 'read:admin:meta',
	res: s.obj({
		range: s.en(['24h', '7d', '30d'] as const),
		from: s.str(),
		to: s.str(),
		versions: s.arr(s.str()),
		currentVersion: s.strN(),
		config: s.obj({
			sampleRate: s.num(),
			retentionDays: s.int(),
		}),
		budgets: budgetsSchema,
		headline: headlineSchema,
		byClient: s.obj({
			'pakki-web-pc': headlineSchema,
			'pakki-web-mobile': headlineSchema,
			'pakki-pwa-pc': headlineSchema,
			'pakki-pwa-mobile': headlineSchema,
			'classic-web-pc': headlineSchema,
			'classic-web-mobile': headlineSchema,
			'classic-pwa-pc': headlineSchema,
			'classic-pwa-mobile': headlineSchema,
		}),
		hardwareProfile: hardwareProfileSchema,
	}),
} as const;

export const paramDef = {
	type: 'object' as const,
	properties: {
		range: rangeParam,
		client: clientFilterParam,
		platform: platformFilterParam,
		netClass: netClassFilterParam,
		version: versionFilterParam,
	},
	required: [] as const,
} as const;

@Injectable()
export default class extends Endpoint<typeof meta, typeof paramDef> {
	constructor(service: ClientTelemetryService) {
		super(meta, paramDef, async (ps, me) => {
			return await service.getOverview({
				range: ps.range,
				client: ps.client,
				platform: ps.platform,
				netClass: ps.netClass,
				version: ps.version,
			});
		});
	}
}
