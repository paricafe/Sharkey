/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Injectable } from '@nestjs/common';
import { Endpoint } from '@/server/api/endpoint-base.js';
import ms from 'ms';
import { PariGamesService, PARI_GAME_IDS } from '@/core/PariGamesService.js';
import { ApiError } from '@/server/api/error.js';
import { p, s, err } from '@/misc/schema-dsl.js';

export const meta = {
	requireCredential: true,
	kind: 'write:account',
	limit: { duration: ms('1minute'), max: 30 },
	errors: {
		invalidToken: err('INVALID_TOKEN', 'Provided run token is invalid or expired.', 'f44b08e0-1d4c-4c3c-96f9-26c62b4d6e30'),
		invalidScore: err('INVALID_SCORE', 'Submitted score failed verification.', '30e04f1e-1d06-4417-b84c-8d952f5989b4'),
	},
	res: s.obj({
		recordId: s.idN(),
		score: s.int(),
		nearMisses: s.int(),
		weekKey: s.str(),
		weeklyBest: s.int(),
		allTimeBest: s.int(),
		weeklyRank: s.intN(),
		allTimeRank: s.intN(),
		isNewWeeklyBest: s.bool(),
		isNewAllTimeBest: s.bool(),
	}),
} as const;

export const paramDef = p.obj({
	gameId: p.en(PARI_GAME_IDS),
	runToken: p.str({ minLength: 16, maxLength: 128 }),
	score: p.int({ minimum: 0, maximum: 500_000 }),
	nearMisses: p.int({ minimum: 0, maximum: 10_000, default: 0 }),
	durationMs: p.int({ minimum: 0, maximum: 30 * 60 * 1000 }),
}, ['gameId', 'runToken', 'score', 'durationMs']);

@Injectable()
export default class extends Endpoint<typeof meta, typeof paramDef> {
	constructor(service: PariGamesService) {
		super(meta, paramDef, async (ps, me) => {
			const outcome = await service.submitScore(me, {
				gameId: ps.gameId,
				runToken: ps.runToken,
				score: ps.score,
				nearMisses: ps.nearMisses,
				durationMs: ps.durationMs,
			});
			if (!outcome.ok) {
				throw new ApiError(outcome.code === 'INVALID_TOKEN' ? meta.errors.invalidToken : meta.errors.invalidScore);
			}
			return outcome.result;
		});
	}
}
