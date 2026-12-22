/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Injectable } from '@nestjs/common';
import { Endpoint } from '@/server/api/endpoint-base.js';
import { ClientTelemetryService } from '@/core/telemetry/ClientTelemetryService.js';
import { p } from '@/misc/schema-dsl.js';
import { rangeParam, clientFilterParam, platformFilterParam, netClassFilterParam, versionFilterParam } from '@/server/api/admin-telemetry-schemas.js';

export const meta = {
	tags: ['admin', 'meta'],
	requireCredential: true,
	requireAdmin: true,
	kind: 'read:admin:meta',
	res: {
		type: 'object' as const,
		optional: false,
		nullable: false,
		additionalProperties: true,
	},
} as const;

export const paramDef = {
	type: 'object' as const,
	properties: {
		range: rangeParam,
		client: clientFilterParam,
		platform: platformFilterParam,
		netClass: netClassFilterParam,
		version: versionFilterParam,
		currentVersion: p.str({ maxLength: 32 }),
		previousVersion: p.str({ maxLength: 32 }),
	},
	required: [] as const,
} as const;

@Injectable()
export default class extends Endpoint<typeof meta, typeof paramDef> {
	constructor(service: ClientTelemetryService) {
		super(meta, paramDef, async (ps, me) => {
			return await service.exportAiBundle({
				range: ps.range,
				client: ps.client,
				platform: ps.platform,
				netClass: ps.netClass,
				version: ps.version,
				currentVersion: ps.currentVersion,
				previousVersion: ps.previousVersion,
			});
		});
	}
}
