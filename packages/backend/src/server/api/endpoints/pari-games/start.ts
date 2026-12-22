/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Injectable } from '@nestjs/common';
import { Endpoint } from '@/server/api/endpoint-base.js';
import ms from 'ms';
import { PariGamesService, PARI_GAME_IDS } from '@/core/PariGamesService.js';
import { p, s } from '@/misc/schema-dsl.js';

export const meta = {
	requireCredential: true,
	kind: 'write:account',
	limit: { duration: ms('1minute'), max: 60 },
	errors: {},
	res: s.obj({
		runToken: s.str(),
		startedAt: s.date(),
		weekKey: s.str(),
		weekResetAt: s.date(),
	}),
} as const;

export const paramDef = p.obj({
	gameId: p.en(PARI_GAME_IDS),
}, ['gameId']);

@Injectable()
export default class extends Endpoint<typeof meta, typeof paramDef> {
	constructor(service: PariGamesService) {
		super(meta, paramDef, async (ps, me) => {
			return await service.startRun(me, ps.gameId);
		});
	}
}
