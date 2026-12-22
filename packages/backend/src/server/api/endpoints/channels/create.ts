/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Inject, Injectable } from '@nestjs/common';
import ms from 'ms';
import { Endpoint } from '@/server/api/endpoint-base.js';
import type { ChannelsRepository, DriveFilesRepository, MiDriveFile } from '@/models/_.js';
import type { MiChannel } from '@/models/Channel.js';
import { IdService } from '@/core/IdService.js';
import { ChannelEntityService } from '@/core/entities/ChannelEntityService.js';
import { ChannelFollowingService } from '@/core/ChannelFollowingService.js';
import {
	CHANNEL_HANDLE_INVALID_ERROR_ID,
	CHANNEL_HANDLE_TAKEN_ERROR_ID,
	ChannelFederationService,
} from '@/core/ChannelFederationService.js';
import { IdentifiableError } from '@/misc/identifiable-error.js';
import { DI } from '@/di-symbols.js';
import { ApiError } from '../../error.js';

export const meta = {
	tags: ['channels'],

	requireCredential: true,

	prohibitMoved: true,

	kind: 'write:channels',

	limit: {
		duration: ms('1hour'),
		max: 10,
	},

	res: {
		type: 'object',
		optional: false, nullable: false,
		ref: 'Channel',
	},

	errors: {
		noSuchFile: {
			message: 'No such file.',
			code: 'NO_SUCH_FILE',
			id: 'cd1e9f3e-5a12-4ab4-96f6-5d0a2cc32050',
		},
		federationDisabled: {
			message: 'Channel federation is disabled on this server.',
			code: 'CHANNEL_FEDERATION_DISABLED',
			id: 'c6c8e0b2-0f45-4c8d-b56d-401c78c8b101',
		},
		invalidHandle: {
			message: 'Channel handle must be 2-32 alphanumeric or underscore characters.',
			code: 'INVALID_CHANNEL_HANDLE',
			id: 'c6c8e0b2-0f45-4c8d-b56d-401c78c8b102',
		},
		handleTaken: {
			message: 'This channel handle is already taken.',
			code: 'CHANNEL_HANDLE_TAKEN',
			id: 'c6c8e0b2-0f45-4c8d-b56d-401c78c8b103',
		},
		requiresExternalRenote: {
			message: 'Allow renote to external must be enabled to federate a channel.',
			code: 'REQUIRES_ALLOW_RENOTE_TO_EXTERNAL',
			id: 'c6c8e0b2-0f45-4c8d-b56d-401c78c8b104',
		},
	},
} as const;

export const paramDef = {
	type: 'object',
	properties: {
		name: { type: 'string', minLength: 1, maxLength: 128 },
		description: { type: 'string', nullable: true, minLength: 1, maxLength: 2048 },
		bannerId: { type: 'string', format: 'misskey:id', nullable: true },
		avatarId: { type: 'string', format: 'misskey:id', nullable: true },
		color: { type: 'string', minLength: 1, maxLength: 16 },
		isSensitive: { type: 'boolean', nullable: true },
		allowRenoteToExternal: { type: 'boolean', nullable: true },
		broadcastToPublicTimeline: { type: 'boolean', nullable: true },
		federationEnabled: { type: 'boolean', nullable: true },
		handle: { type: 'string', nullable: true, maxLength: 64 },
		postPolicy: { type: 'string', enum: ['open', 'followers', 'local_only'] },
	},
	required: ['name'],
} as const;

@Injectable()
export default class extends Endpoint<typeof meta, typeof paramDef> { // eslint-disable-line import/no-default-export
	constructor(
		@Inject(DI.driveFilesRepository)
		private driveFilesRepository: DriveFilesRepository,

		@Inject(DI.channelsRepository)
		private channelsRepository: ChannelsRepository,

		private idService: IdService,
		private channelEntityService: ChannelEntityService,
		private channelFollowingService: ChannelFollowingService,
		private channelFederationService: ChannelFederationService,
	) {
		super(meta, paramDef, async (ps, me) => {
			let banner: MiDriveFile | null = null;
			if (ps.bannerId != null) {
				banner = await this.driveFilesRepository.findOneBy({
					id: ps.bannerId,
					userId: me.id,
				});

				if (banner == null) {
					throw new ApiError(meta.errors.noSuchFile);
				}
			}

			let avatar: MiDriveFile | null = null;
			if (ps.avatarId != null) {
				avatar = await this.driveFilesRepository.findOneBy({
					id: ps.avatarId,
					userId: me.id,
				});

				if (avatar == null) {
					throw new ApiError(meta.errors.noSuchFile);
				}
			}

			const allowRenoteToExternal = ps.allowRenoteToExternal ?? true;
			const federationEnabled = ps.federationEnabled ?? false;
			let handle: string | null = null;
			let handleLower: string | null = null;
			let keypair: { publicKeyPem: string; privateKeyPem: string } | null = null;

			if (federationEnabled) {
				if (!this.channelFederationService.isGloballyEnabled()) {
					throw new ApiError(meta.errors.federationDisabled);
				}
				if (!allowRenoteToExternal) {
					throw new ApiError(meta.errors.requiresExternalRenote);
				}
				if (!ps.handle || ps.handle.trim() === '') {
					throw new ApiError(meta.errors.invalidHandle);
				}
			}

			if (ps.handle && ps.handle.trim() !== '') {
				try {
					const normalized = this.channelFederationService.normalizeAndValidateHandle(ps.handle);
					await this.channelFederationService.assertHandleAvailable(normalized.handleLower);
					handle = normalized.handle;
					handleLower = normalized.handleLower;
				} catch (e) {
					if (e instanceof IdentifiableError) {
						if (e.id === CHANNEL_HANDLE_INVALID_ERROR_ID) throw new ApiError(meta.errors.invalidHandle);
						if (e.id === CHANNEL_HANDLE_TAKEN_ERROR_ID) throw new ApiError(meta.errors.handleTaken);
					}
					throw e;
				}
			}

			if (federationEnabled) {
				keypair = this.channelFederationService.generateKeypair();
			}

			const channel = await this.channelsRepository.insertOne({
				id: this.idService.gen(),
				userId: me.id,
				name: ps.name,
				description: ps.description ?? null,
				bannerId: banner ? banner.id : null,
				avatarId: avatar ? avatar.id : null,
				isSensitive: ps.isSensitive ?? false,
				...(ps.color !== undefined ? { color: ps.color } : {}),
				allowRenoteToExternal,
				broadcastToPublicTimeline: ps.broadcastToPublicTimeline ?? false,
				federationEnabled,
				handle,
				handleLower,
				postPolicy: ps.postPolicy ?? 'followers',
				...(keypair ?? {}),
			} as MiChannel);

			await this.channelFollowingService.follow(me, channel).catch(() => {});

			return await this.channelEntityService.pack(channel, me);
		});
	}
}
