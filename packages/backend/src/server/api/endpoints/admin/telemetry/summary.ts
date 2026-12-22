/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Injectable } from '@nestjs/common';
import { Endpoint } from '@/server/api/endpoint-base.js';
import { ClientTelemetryService } from '@/core/telemetry/ClientTelemetryService.js';
import { s } from '@/misc/schema-dsl.js';
import { rangeParam, headlineSchema, budgetsSchema } from '@/server/api/admin-telemetry-schemas.js';

export const meta = {
	tags: ['admin', 'meta'],
	requireCredential: true,
	requireAdmin: true,
	kind: 'read:admin:meta',
	res: s.obj({
		range: s.en(['24h', '7d', '30d'] as const),
		sampleRate: s.num(),
		currentVersion: s.strN(),
		previousVersion: s.strN(),
		headline: headlineSchema,
		regressedCount: s.int(),
		budgets: budgetsSchema,
	}),
} as const;

export const paramDef = {
	type: 'object' as const,
	properties: {
		range: rangeParam,
	},
	required: [] as const,
} as const;

@Injectable()
export default class extends Endpoint<typeof meta, typeof paramDef> {
	constructor(service: ClientTelemetryService) {
		super(meta, paramDef, async (ps, me) => {
			return await service.getSummary(ps.range);
		});
	}
}
