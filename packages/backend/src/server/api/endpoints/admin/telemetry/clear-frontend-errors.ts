/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Injectable } from '@nestjs/common';
import { Endpoint } from '@/server/api/endpoint-base.js';
import { ClientTelemetryService } from '@/core/telemetry/ClientTelemetryService.js';
import { s } from '@/misc/schema-dsl.js';

export const meta = {
	tags: ['admin', 'meta'],
	requireCredential: true,
	requireAdmin: true,
	kind: 'write:admin:meta',
	res: s.obj({
		cleared: s.int(),
	}),
} as const;

export const paramDef = {
	type: 'object' as const,
	properties: {},
	required: [] as const,
} as const;

@Injectable()
export default class extends Endpoint<typeof meta, typeof paramDef> {
	constructor(service: ClientTelemetryService) {
		super(meta, paramDef, async (ps, me) => {
			return await service.clearFrontendErrors();
		});
	}
}
