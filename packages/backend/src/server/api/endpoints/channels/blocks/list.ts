/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Inject, Injectable } from '@nestjs/common';
import { In } from 'typeorm';
import { Endpoint } from '@/server/api/endpoint-base.js';
import type { ChannelsRepository, UsersRepository } from '@/models/_.js';
import { ChannelFederationService } from '@/core/ChannelFederationService.js';
import { RoleService } from '@/core/RoleService.js';
import { UserEntityService } from '@/core/entities/UserEntityService.js';
import { DI } from '@/di-symbols.js';
import { ApiError } from '../../../error.js';

export const meta = {
	tags: ['channels'],

	requireCredential: true,

	kind: 'read:channels',

	res: {
		type: 'array',
		optional: false, nullable: false,
		items: {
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
	},

	errors: {
		noSuchChannel: {
			message: 'No such channel.',
			code: 'NO_SUCH_CHANNEL',
			id: 'd98047be-2b12-4de8-a6b1-71b4d8c0f001',
		},
		accessDenied: {
			message: 'You do not have moderation privilege of the channel.',
			code: 'ACCESS_DENIED',
			id: 'd98047be-2b12-4de8-a6b1-71b4d8c0f002',
		},
	},
} as const;

export const paramDef = {
	type: 'object',
	properties: {
		channelId: { type: 'string', format: 'misskey:id' },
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

			const blocks = await this.channelFederationService.listBlocks(channel.id);
			const userIds = blocks.map(b => b.userId).filter((id): id is string => id != null);
			const users = userIds.length > 0 ? await this.usersRepository.findBy({ id: In(userIds) }) : [];
			const packedUsers = new Map(await Promise.all(users.map(async u => [u.id, await this.userEntityService.pack(u, me)] as const)));

			return blocks.map(b => ({
				id: b.id,
				channelId: b.channelId,
				userId: b.userId,
				host: b.host,
				user: b.userId ? packedUsers.get(b.userId) ?? null : null,
			}));
		});
	}
}
