/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Inject, Injectable } from '@nestjs/common';
import ms from 'ms';
import { Endpoint } from '@/server/api/endpoint-base.js';
import type { DriveFilesRepository, ChannelsRepository, MiDriveFile } from '@/models/_.js';
import { ChannelEntityService } from '@/core/entities/ChannelEntityService.js';
import {
	CHANNEL_HANDLE_INVALID_ERROR_ID,
	CHANNEL_HANDLE_TAKEN_ERROR_ID,
	ChannelFederationService,
} from '@/core/ChannelFederationService.js';
import { IdentifiableError } from '@/misc/identifiable-error.js';
import { DI } from '@/di-symbols.js';
import { RoleService } from '@/core/RoleService.js';
import { ApiError } from '../../error.js';

export const meta = {
	tags: ['channels'],

	requireCredential: true,

	kind: 'write:channels',

	res: {
		type: 'object',
		optional: false, nullable: false,
		ref: 'Channel',
	},

	errors: {
		noSuchChannel: {
			message: 'No such channel.',
			code: 'NO_SUCH_CHANNEL',
			id: 'f9c5467f-d492-4c3c-9a8d-a70dacc86512',
		},
		accessDenied: {
			message: 'You do not have edit privilege of the channel.',
			code: 'ACCESS_DENIED',
			id: '1fb7cb09-d46a-4fdf-b8df-057788cce513',
		},
		noSuchFile: {
			message: 'No such file.',
			code: 'NO_SUCH_FILE',
			id: 'e86c14a4-0da2-4032-8df3-e737a04c7f3b',
		},
		federationDisabled: {
			message: 'Channel federation is disabled on this server.',
			code: 'CHANNEL_FEDERATION_DISABLED',
			id: 'c6c8e0b2-0f45-4c8d-b56d-401c78c8b201',
		},
		invalidHandle: {
			message: 'Channel handle must be 2-32 alphanumeric or underscore characters.',
			code: 'INVALID_CHANNEL_HANDLE',
			id: 'c6c8e0b2-0f45-4c8d-b56d-401c78c8b202',
		},
		handleTaken: {
			message: 'This channel handle is already taken.',
			code: 'CHANNEL_HANDLE_TAKEN',
			id: 'c6c8e0b2-0f45-4c8d-b56d-401c78c8b203',
		},
		requiresExternalRenote: {
			message: 'Allow renote to external must be enabled to federate a channel.',
			code: 'REQUIRES_ALLOW_RENOTE_TO_EXTERNAL',
			id: 'c6c8e0b2-0f45-4c8d-b56d-401c78c8b204',
		},
		archivedChannel: {
			message: 'Cannot enable federation on an archived channel.',
			code: 'ARCHIVED_CHANNEL',
			id: 'c6c8e0b2-0f45-4c8d-b56d-401c78c8b205',
		},
	},

	limit: {
		duration: ms('1hour'),
		max: 10,
	},
} as const;

export const paramDef = {
	type: 'object',
	properties: {
		channelId: { type: 'string', format: 'misskey:id' },
		name: { type: 'string', minLength: 1, maxLength: 128 },
		description: { type: 'string', nullable: true, minLength: 1, maxLength: 2048 },
		bannerId: { type: 'string', format: 'misskey:id', nullable: true },
		avatarId: { type: 'string', format: 'misskey:id', nullable: true },
		isArchived: { type: 'boolean', nullable: true },
		pinnedNoteIds: {
			type: 'array',
			items: {
				type: 'string', format: 'misskey:id',
			},
		},
		color: { type: 'string', minLength: 1, maxLength: 16 },
		isSensitive: { type: 'boolean', nullable: true },
		allowRenoteToExternal: { type: 'boolean', nullable: true },
		broadcastToPublicTimeline: { type: 'boolean', nullable: true },
		federationEnabled: { type: 'boolean', nullable: true },
		handle: { type: 'string', nullable: true, maxLength: 64 },
		postPolicy: { type: 'string', enum: ['open', 'followers', 'local_only'] },
	},
	required: ['channelId'],
} as const;

@Injectable()
export default class extends Endpoint<typeof meta, typeof paramDef> { // eslint-disable-line import/no-default-export
	constructor(
		@Inject(DI.channelsRepository)
		private channelsRepository: ChannelsRepository,

		@Inject(DI.driveFilesRepository)
		private driveFilesRepository: DriveFilesRepository,

		private channelEntityService: ChannelEntityService,
		private channelFederationService: ChannelFederationService,
		private roleService: RoleService,
	) {
		super(meta, paramDef, async (ps, me) => {
			const channel = await this.channelsRepository.findOneBy({
				id: ps.channelId,
			});

			if (channel == null) {
				throw new ApiError(meta.errors.noSuchChannel);
			}

			const iAmModerator = await this.roleService.isModerator(me);
			if (channel.userId !== me.id && !iAmModerator) {
				throw new ApiError(meta.errors.accessDenied);
			}

			let banner: MiDriveFile | null | undefined = undefined;
			if (ps.bannerId != null && ps.bannerId !== channel.bannerId) {
				banner = await this.driveFilesRepository.findOneBy({
					id: ps.bannerId,
					userId: me.id,
				});

				if (banner == null) {
					throw new ApiError(meta.errors.noSuchFile);
				}
			} else if (ps.bannerId === null) {
				banner = null;
			}

			let avatar: MiDriveFile | null | undefined = undefined;
			if (ps.avatarId != null && ps.avatarId !== channel.avatarId) {
				avatar = await this.driveFilesRepository.findOneBy({
					id: ps.avatarId,
					userId: me.id,
				});

				if (avatar == null) {
					throw new ApiError(meta.errors.noSuchFile);
				}
			} else if (ps.avatarId === null) {
				avatar = null;
			}

			const nextIsArchived = typeof ps.isArchived === 'boolean' ? ps.isArchived : channel.isArchived === true;
			const nextAllowRenoteToExternal = typeof ps.allowRenoteToExternal === 'boolean'
				? ps.allowRenoteToExternal
				: channel.allowRenoteToExternal !== false;
			const currentFederationEnabled = channel.federationEnabled === true;
			let nextFederationEnabled = typeof ps.federationEnabled === 'boolean'
				? ps.federationEnabled
				: currentFederationEnabled;

			if (nextIsArchived || !nextAllowRenoteToExternal) {
				if (ps.federationEnabled === true) {
					throw new ApiError(nextIsArchived ? meta.errors.archivedChannel : meta.errors.requiresExternalRenote);
				}
				nextFederationEnabled = false;
			}

			let handlePatch: { handle?: string | null; handleLower?: string | null } = {};
			let effectiveHandle = channel.handle;
			if (ps.handle !== undefined) {
				if (ps.handle === null || ps.handle.trim() === '') {
					effectiveHandle = null;
					handlePatch = { handle: null, handleLower: null };
				} else {
					try {
						const normalized = this.channelFederationService.normalizeAndValidateHandle(ps.handle);
						await this.channelFederationService.assertHandleAvailable(normalized.handleLower, channel.id);
						effectiveHandle = normalized.handle;
						handlePatch = { handle: normalized.handle, handleLower: normalized.handleLower };
					} catch (e) {
						if (e instanceof IdentifiableError) {
							if (e.id === CHANNEL_HANDLE_INVALID_ERROR_ID) throw new ApiError(meta.errors.invalidHandle);
							if (e.id === CHANNEL_HANDLE_TAKEN_ERROR_ID) throw new ApiError(meta.errors.handleTaken);
						}
						throw e;
					}
				}
			}

			if (nextFederationEnabled) {
				if (!this.channelFederationService.isGloballyEnabled()) {
					throw new ApiError(meta.errors.federationDisabled);
				}
				if (!effectiveHandle) {
					throw new ApiError(meta.errors.invalidHandle);
				}
			}

			const keypairPatch = nextFederationEnabled && (!channel.publicKeyPem || !channel.privateKeyPem)
				? this.channelFederationService.generateKeypair()
				: {};

			await this.channelsRepository.update(channel.id, {
				...(ps.name !== undefined ? { name: ps.name } : {}),
				...(ps.description !== undefined ? { description: ps.description } : {}),
				...(ps.pinnedNoteIds !== undefined ? { pinnedNoteIds: ps.pinnedNoteIds } : {}),
				...(ps.color !== undefined ? { color: ps.color } : {}),
				...(typeof ps.isArchived === 'boolean' ? { isArchived: ps.isArchived } : {}),
				...(banner !== undefined ? { bannerId: banner ? banner.id : null } : {}),
				...(avatar !== undefined ? { avatarId: avatar ? avatar.id : null } : {}),
				...(typeof ps.isSensitive === 'boolean' ? { isSensitive: ps.isSensitive } : {}),
				...(typeof ps.allowRenoteToExternal === 'boolean' ? { allowRenoteToExternal: ps.allowRenoteToExternal } : {}),
				...(typeof ps.broadcastToPublicTimeline === 'boolean' ? { broadcastToPublicTimeline: ps.broadcastToPublicTimeline } : {}),
				...(nextFederationEnabled !== currentFederationEnabled ? { federationEnabled: nextFederationEnabled } : {}),
				...(ps.postPolicy !== undefined ? { postPolicy: ps.postPolicy } : {}),
				...handlePatch,
				...keypairPatch,
			});

			const updated = await this.channelsRepository.findOneByOrFail({ id: channel.id });
			if (channel.federationEnabled && channel.handleLower && updated.handleLower !== channel.handleLower) {
				await this.channelFederationService.reserveUsedHandle(channel.handleLower);
			}
			const metadataChanged = ps.name !== undefined
				|| ps.description !== undefined
				|| banner !== undefined
				|| avatar !== undefined
				|| ps.postPolicy !== undefined
				|| ps.handle !== undefined;
			if (updated.federationEnabled && metadataChanged) {
				void this.channelFederationService.broadcastChannelUpdate(updated).catch(() => {});
			}

			return await this.channelEntityService.pack(updated, me);
		});
	}
}
