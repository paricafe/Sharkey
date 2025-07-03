/*
 * SPDX-FileCopyrightText: Lillychan and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Inject, Injectable } from '@nestjs/common';
import { Endpoint } from '@/server/api/endpoint-base.js';
import type { UsersRepository, UserProfilesRepository, MiMeta, UserSecurityKeysRepository } from '@/models/_.js';
import { DI } from '@/di-symbols.js';
import { ModerationLogService } from '@/core/ModerationLogService.js';
import { isSystemAccount } from '@/misc/is-system-account.js';

export const meta = {
	tags: ['admin'],

	requireCredential: true,
	requireModerator: true,
	kind: 'write:admin:reset-twofactor',

	secure: true,
} as const;

export const paramDef = {
	type: 'object',
	properties: {
		userId: { type: 'string', format: 'misskey:id' },
	},
	required: ['userId'],
} as const;

@Injectable()
export default class extends Endpoint<typeof meta, typeof paramDef> { // eslint-disable-line import/no-default-export
	constructor(
		@Inject(DI.meta)
		private serverSettings: MiMeta,

		@Inject(DI.usersRepository)
		private usersRepository: UsersRepository,

		@Inject(DI.userProfilesRepository)
		private userProfilesRepository: UserProfilesRepository,

		@Inject(DI.userSecurityKeysRepository)
		private userSecurityKeysRepository: UserSecurityKeysRepository,

		private moderationLogService: ModerationLogService,
	) {
		super(meta, paramDef, async (ps, me) => {
			const user = await this.usersRepository.findOneBy({ id: ps.userId });

			if (user == null) {
				throw new Error('user not found');
			}

			if (this.serverSettings.rootUserId === user.id) {
				throw new Error('cannot reset 2fa of root');
			}

			if (isSystemAccount(user)) {
				throw new Error('cannot reset 2fa of system account');
			}

			await this.userProfilesRepository.update({
				userId: user.id,
			}, {
				twoFactorEnabled: false,
				twoFactorSecret: null,
				twoFactorTempSecret: null,
				twoFactorBackupSecret: null,
				usePasswordLessLogin: false,
			});

			await this.userSecurityKeysRepository.delete({
				userId: user.id,
			});

			await this.moderationLogService.log(me, 'resetTwoFactor', {
				userId: user.id,
				userUsername: user.username,
				userHost: user.host,
			});
		});
	}
}
