/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import ms from 'ms';
import { p, s } from '@/misc/schema-dsl.js';

export const recapHighlightSchema = s.obj({
	id: s.id(),
	createdAt: s.date(),
	text: s.str(),
	cw: s.strN(),
	url: s.str(),
	reactionsCount: s.int(),
	renoteCount: s.int(),
	repliesCount: s.int(),
});

export const recapPartnerSchema = s.obj({
	id: s.id(),
	name: s.str(),
	username: s.str(),
	host: s.strN(),
	handle: s.str(),
	avatarUrl: s.strN(),
	score: s.int(),
});

export const recapPayloadSchema = s.obj({
	year: s.int(),
	isLowActivity: s.bool(),
	companionDays: s.int(),
	user: s.obj({
		id: s.id(),
		name: s.str(),
		username: s.str(),
		handle: s.str(),
		avatarUrl: s.strN(),
		followersCount: s.int(),
		followingCount: s.int(),
		notesCount: s.int(),
	}),
	instance: s.obj({
		name: s.str(),
		host: s.str(),
		iconUrl: s.strN(),
		localNotes: s.int(),
		sharePercent: s.num(),
	}),
	overview: s.obj({
		totalNotes: s.int(),
		normalNotes: s.int(),
		replyNotes: s.int(),
		renoteNotes: s.int(),
		notesWithFiles: s.int(),
		totalChars: s.int(),
		longestNoteChars: s.int(),
		activeDays: s.int(),
		loggedInDays: s.int(),
		monthlyNotes: s.arr(s.int()),
		monthlyActivity: s.arr(s.int()),
		mediaBreakdown: s.obj({
			image: s.int(),
			video: s.int(),
			audio: s.int(),
			other: s.int(),
		}),
		clippedTotal: s.int(),
		pollsCount: s.int(),
		federatedHostsCount: s.int(),
		instanceLocalNotes: s.int(),
		instanceSharePercent: s.num(),
	}),
	rhythm: s.obj({
		hourlyActivity: s.arr(s.int()),
		peakHour: s.int(),
		secondaryPeakHour: s.int(),
		longestStreakDays: s.int(),
		busiestDay: {
			type: 'object' as const,
			nullable: true,
			optional: false,
			properties: {
				dateKey: s.str(),
				count: s.int(),
			},
			required: ['dateKey', 'count'] as const,
		},
		source: s.en(['notes', 'activity'] as const),
		chronotypeCode: s.en([
			'midnightDrifter',
			'nightOwl',
			'dawnBrew',
			'earlyBird',
			'afternoonSip',
			'twilightRoast',
			'allDayAura',
			'eveningGlow',
			'dayWalker',
		] as const),
	}),
	reactions: s.obj({
		receivedTotal: s.int(),
		sentTotal: s.int(),
		topReceived: s.arr(s.obj({ reaction: s.str(), count: s.int() })),
		topSent: s.arr(s.obj({ reaction: s.str(), count: s.int() })),
		topTextEmojis: s.arr(s.obj({ name: s.str(), count: s.int() })),
	}),
	emojiUrls: {
		type: 'object' as const,
		optional: false,
		nullable: false,
		additionalProperties: { type: 'string' as const },
	},
	highlights: s.arr(recapHighlightSchema),
	social: s.obj({
		topPartners: s.arr(recapPartnerSchema),
		followersDelta: s.int(),
		followingDelta: s.int(),
		source: s.en(['notes', 'reactions'] as const),
	}),
	keywords: s.arr(s.obj({
		word: s.str(),
		df: s.int(),
		kind: s.en(['phrase', 'word'] as const),
	})),
	achievements: s.obj({
		inYear: s.arr(s.obj({ name: s.str(), unlockedAt: s.num() })),
		totalCount: s.int(),
	}),
	persona: s.obj({
		code: s.en([
			'quietObserver',
			'silentCheerleader',
			'visualCurator',
			'longformWriter',
			'renoteCurator',
			'federationVoyager',
			'streakKeeper',
			'nightCreator',
			'dawnRoaster',
			'popularBarista',
			'socialSpark',
			'reactionAlchemist',
			'originalRoaster',
			'steadySipper',
		] as const),
	}),
});
