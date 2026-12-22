/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Inject, Injectable } from '@nestjs/common';
import { Endpoint } from '@/server/api/endpoint-base.js';
import type { ChannelsRepository, UsersRepository, MiUser } from '@/models/_.js';
import { ChannelFederationService } from '@/core/ChannelFederationService.js';
import { RoleService } from '@/core/RoleService.js';
import { UserEntityService } from '@/core/entities/UserEntityService.js';
import { IdentifiableError } from '@/misc/identifiable-error.js';
import { DI } from '@/di-symbols.js';
import { ApiError } from '../../../error.js';

export const meta = {
	tags: ['channels'],

	requireCredential: true,

	prohibitMoved: true,

	kind: 'write:channels',

	res: {
		type: 'object',
		optional: false, nullable: false,
		properties: {
			id: { type: 'string', optional: false, nullable: false, format: 'id' },
			channelId: { type: 'string', optional: false, nullable: false, format: 'id' },
			userId: { type: 'string', optional: false, nullable: true, format: 'id' },
			host: { type: 'string', optional: false, nullable: true },
			user: { type: 'object', optional: false, nullable: true, ref: 'UserLite' },
		},
	},

	errors: {
		noSuchChannel: {
			message: 'No such channel.',
			code: 'NO_SUCH_CHANNEL',
			id: 'd98047be-2b12-4de8-a6b1-71b4d8c0f011',
		},
		accessDenied: {
			message: 'You do not have moderation privilege of the channel.',
			code: 'ACCESS_DENIED',
			id: 'd98047be-2b12-4de8-a6b1-71b4d8c0f012',
		},
		noSuchUser: {
			message: 'No such user.',
			code: 'NO_SUCH_USER',
			id: 'd98047be-2b12-4de8-a6b1-71b4d8c0f013',
		},
		invalidParam: {
			message: 'Provide either userId or host (cannot block channel owner).',
			code: 'INVALID_PARAM',
			id: 'd98047be-2b12-4de8-a6b1-71b4d8c0f014',
		},
	},
} as const;

export const paramDef = {
	type: 'object',
	properties: {
		channelId: { type: 'string', format: 'misskey:id' },
		userId: { type: 'string', format: 'misskey:id', nullable: true },
		host: { type: 'string', nullable: true, minLength: 1, maxLength: 128 },
	},
	required: ['channelId'],
} as const;

@Injectable()
export default class extends Endpoint<typeof meta, typeof paramDef> { // eslint-disable-line import/no-default-export
	constructor(
		@Inject(DI.channelsRepository)
		private channelsRepository: ChannelsRepository,

		@Inject(DI.usersRepository)
		private usersRepository: UsersRepository,

		private channelFederationService: ChannelFederationService,
		private roleService: RoleService,
		private userEntityService: UserEntityService,
	) {
		super(meta, paramDef, async (ps, me) => {
			const channel = await this.channelsRepository.findOneBy({ id: ps.channelId });
			if (channel == null) throw new ApiError(meta.errors.noSuchChannel);
			const iAmModerator = await this.roleService.isModerator(me);
			if (channel.userId !== me.id && !iAmModerator) throw new ApiError(meta.errors.accessDenied);

			let targetUser: MiUser | null = null;
			if (ps.userId) {
				targetUser = await this.usersRepository.findOneBy({ id: ps.userId });
				if (targetUser == null) throw new ApiError(meta.errors.noSuchUser);
			}

			try {
				const created = await this.channelFederationService.addBlock(channel, {
					userId: ps.userId ?? null,
					host: ps.host ?? null,
				});
				return {
					id: created.id,
					channelId: created.channelId,
					userId: created.userId,
					host: created.host,
					user: targetUser ? await this.userEntityService.pack(targetUser, me) : null,
				};
			} catch (e) {
				if (e instanceof IdentifiableError) throw new ApiError(meta.errors.invalidParam);
				throw e;
			}
		});
	}
}
