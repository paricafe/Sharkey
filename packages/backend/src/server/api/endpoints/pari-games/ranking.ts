/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Injectable } from '@nestjs/common';
import { Endpoint } from '@/server/api/endpoint-base.js';
import { PariGamesService, PARI_GAME_IDS } from '@/core/PariGamesService.js';
import { p, s } from '@/misc/schema-dsl.js';

export const meta = {
	allowGet: true,
	cacheSec: 15,
	errors: {},
	res: s.obj({
		gameId: s.en(PARI_GAME_IDS),
		scope: s.en(['weekly', 'all'] as const),
		weekKey: s.str(),
		weekResetAt: s.date(),
		entries: s.arr(s.obj({
			rank: s.int(),
			recordId: s.id(),
			score: s.int(),
			nearMisses: s.int(),
			playedAt: s.date(),
			user: s.ref('UserLite'),
		})),
		me: {
			type: 'object' as const,
			optional: false,
			nullable: true,
			properties: {
				bestScore: s.int(),
				rank: s.int(),
			},
			required: ['bestScore', 'rank'] as const,
		},
	}),
} as const;

export const paramDef = p.obj({
	gameId: p.en(PARI_GAME_IDS),
	scope: p.en(['weekly', 'all'] as const, { default: 'weekly' }),
	limit: p.int({ minimum: 1, maximum: 50, default: 20 }),
}, ['gameId']);

@Injectable()
export default class extends Endpoint<typeof meta, typeof paramDef> {
	constructor(service: PariGamesService) {
		super(meta, paramDef, async (ps, me) => {
			return await service.getRanking(me, {
				gameId: ps.gameId,
				scope: ps.scope,
				limit: ps.limit,
			});
		});
	}
}
