/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Inject, Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Endpoint } from '@/server/api/endpoint-base.js';
import { ApiError } from '@/server/api/error.js';
import type { MiUser } from '@/models/User.js';
import { MiUserProfile } from '@/models/UserProfile.js';
import { MiUserSecurityKey } from '@/models/UserSecurityKey.js';
import type { UsersRepository, MiMeta } from '@/models/_.js';
import { DI } from '@/di-symbols.js';
import { RoleService } from '@/core/RoleService.js';
import { isSystemAccount } from '@/misc/is-system-account.js';
import { ModerationLogService } from '@/core/ModerationLogService.js';
import { InternalEventService } from '@/global/InternalEventService.js';

export const meta = {
	tags: ['admin'],

	requireCredential: true,
	requireModerator: true,
	kind: 'write:admin:unset-mfa',

	errors: {
		noSuchUser: {
			message: 'No such user.',
			code: 'NO_SUCH_USER',
			id: 'ccafc7fe-5074-4edd-9dc0-8ef9ef6a701d',
		},
		accessDenied: {
			message: 'Access denied.',
			code: 'ACCESS_DENIED',
			id: 'cda8f8ce-89a6-4f92-8055-33bbe0c1464d',
		},
	},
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
		@Inject(DI.db)
		private db: DataSource,

		@Inject(DI.meta)
		private serverSettings: MiMeta,

		@Inject(DI.usersRepository)
		private usersRepository: UsersRepository,

		private moderationLogService: ModerationLogService,
		private readonly roleService: RoleService,
		private readonly internalEventService: InternalEventService,
	) {
		super(meta, paramDef, async (ps, me) => {
			const user = await this.usersRepository.findOneBy({ id: ps.userId });

			if (user == null) {
				throw new ApiError(meta.errors.noSuchUser);
			}

			if (!await this.isAllowed(me, user)) {
				throw new ApiError(meta.errors.accessDenied);
			}

			await this.db.transaction(async (transactionalEntityManager) => {
				await transactionalEntityManager.delete(MiUserSecurityKey, { userId: user.id });

				await transactionalEntityManager.update(MiUserProfile, { userId: user.id }, {
					twoFactorTempSecret: null,
					twoFactorSecret: null,
					twoFactorBackupSecret: null,
					twoFactorEnabled: false,
					usePasswordLessLogin: false,
				});
			});

			await this.internalEventService.emit('updateUserProfile', {
				userId: user.id,
				keys: ['twoFactorTempSecret', 'twoFactorSecret', 'twoFactorBackupSecret', 'twoFactorEnabled', 'usePasswordLessLogin'],
			});

			await this.moderationLogService.log(me, 'unsetMfa', {
				userId: user.id,
				userUsername: user.username,
				userHost: user.host,
			});
		});
	}

	public async isAllowed(me: MiUser, user: MiUser): Promise<boolean> {
		if (isSystemAccount(user) || user.host != null) return false;

		const meIsRoot = me.id === this.serverSettings.rootUserId;
		const userIsRoot = user.id === this.serverSettings.rootUserId;
		const meIsAdmin = await this.roleService.isAdministrator(me);
		const userIsAdmin = await this.roleService.isAdministrator(user);
		const userIsMod = await this.roleService.isModerator(user);

		if (me.id === user.id) return true;
		if (meIsRoot) return true;
		if (userIsRoot) return false;
		if (meIsAdmin) return true;

		return !(userIsMod || userIsAdmin);
	}
}
