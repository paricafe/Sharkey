/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Injectable } from '@nestjs/common';
import { Endpoint } from '@/server/api/endpoint-base.js';
import { ClientTelemetryService } from '@/core/telemetry/ClientTelemetryService.js';
import { p, s } from '@/misc/schema-dsl.js';
import { rangeParam, clientFilterParam, platformFilterParam, netClassFilterParam, versionFilterParam } from '@/server/api/admin-telemetry-schemas.js';

export const meta = {
	tags: ['admin', 'meta'],
	requireCredential: true,
	requireAdmin: true,
	kind: 'read:admin:meta',
	res: s.obj({
		tab: s.en(['performance', 'interaction', 'network', 'server-errors'] as const),
		range: s.en(['24h', '7d', '30d'] as const),
		from: s.str(),
		to: s.str(),
		performance: { type: 'object' as const, optional: true, nullable: false, additionalProperties: true },
		interaction: { type: 'object' as const, optional: true, nullable: false, additionalProperties: true },
		network: { type: 'object' as const, optional: true, nullable: false, additionalProperties: true },
		serverErrors: { type: 'object' as const, optional: true, nullable: false, additionalProperties: true },
	}),
} as const;

export const paramDef = {
	type: 'object' as const,
	properties: {
		tab: p.en(['performance', 'interaction', 'network', 'server-errors'] as const),
		range: rangeParam,
		client: clientFilterParam,
		platform: platformFilterParam,
		netClass: netClassFilterParam,
		version: versionFilterParam,
	},
	required: ['tab'] as const,
} as const;

@Injectable()
export default class extends Endpoint<typeof meta, typeof paramDef> {
	constructor(service: ClientTelemetryService) {
		super(meta, paramDef, async (ps, me) => {
			return await service.getBreakdown(ps.tab, {
				range: ps.range,
				client: ps.client,
				platform: ps.platform,
				netClass: ps.netClass,
				version: ps.version,
			});
		});
	}
}
