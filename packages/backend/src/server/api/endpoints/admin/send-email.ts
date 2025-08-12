/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Inject, Injectable } from '@nestjs/common';
import { Endpoint } from '@/server/api/endpoint-base.js';
import { EmailService } from '@/core/EmailService.js';
import { CacheService } from '@/core/CacheService.js';
import { IsNull, Not } from 'typeorm';
import { ApiError } from '../../error.js';
import { DI } from '@/di-symbols.js';
import type { UserProfilesRepository } from '@/models/_.js';
import { ModerationLogService } from '@/core/ModerationLogService.js';

export const meta = {
	tags: ['admin'],

	requireCredential: true,
	requireModerator: true,
	kind: 'write:admin:send-email',

	errors: {
		emailAddressNotSet: {
			message: 'Email address is not set.',
			code: 'EMAIL_ADDRESS_NOT_SET',
			id: '7cc1d85e-2f58-fc31-b644-3de8d0d3421f',
			httpStatusCode: 400,
		},
	},
} as const;

export const paramDef = {
	type: 'object',
	properties: {
		to: { type: 'string' },
		toUserId: { type: 'string', format: 'misskey:id' },
		toEveryone: { type: 'boolean' },
		subject: { type: 'string' },
		text: { type: 'string' },
		textHtml: { type: 'string' },
	},
	required: ['subject', 'text'],
} as const;

@Injectable()
export default class extends Endpoint<typeof meta, typeof paramDef> { // eslint-disable-line import/no-default-export
	constructor(
		private emailService: EmailService,
		private readonly moderationLogService: ModerationLogService,

		@Inject(DI.userProfilesRepository)
		private readonly userProfilesRepository: UserProfilesRepository,
	) {
		super(meta, paramDef, async (ps, me) => {
			let to: string | undefined = undefined;
			let custom: { visibleTo: string | null, bcc: string[] } | undefined = undefined;
			if (ps.toEveryone) {
				const profiles = await this.userProfilesRepository.findBy({
					email: Not(IsNull()),
					emailVerified: true,
				});
				custom = {
					visibleTo: this.emailService.visibleTo("Users"),
					bcc: profiles.map(profile => profile.email!),
				};
			}

			if (!to && !custom) {
				to = ps.to;
			}
			if (!to && !custom && ps.toUserId) {
				const profile = await this.userProfilesRepository.findOneBy({ userId: ps.toUserId });
				to = profile?.email;
			}
			if (!to && !custom) {
				throw new ApiError(meta.errors.emailAddressNotSet);
			}

			await this.moderationLogService.log(me, 'sendEmail', {
				to: to || "(everyone)",
			});

			await this.emailService.sendEmail(to, ps.subject, ps.textHtml ?? ps.text.replace(/&/g, '&amp;').replace(/</g, '&lt;'), ps.text, custom);
		});
	}
}
