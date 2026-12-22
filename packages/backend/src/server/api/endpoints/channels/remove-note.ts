/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Inject, Injectable } from '@nestjs/common';
import { Endpoint } from '@/server/api/endpoint-base.js';
import type { ChannelsRepository, NotesRepository } from '@/models/_.js';
import { ChannelFederationService } from '@/core/ChannelFederationService.js';
import { RoleService } from '@/core/RoleService.js';
import { DI } from '@/di-symbols.js';
import { ApiError } from '../../error.js';

export const meta = {
	tags: ['channels'],

	requireCredential: true,

	prohibitMoved: true,

	kind: 'write:channels',

	errors: {
		noSuchChannel: {
			message: 'No such channel.',
			code: 'NO_SUCH_CHANNEL',
			id: 'd98047be-2b12-4de8-a6b1-71b4d8c0f031',
		},
		accessDenied: {
			message: 'You do not have moderation privilege of the channel.',
			code: 'ACCESS_DENIED',
			id: 'd98047be-2b12-4de8-a6b1-71b4d8c0f032',
		},
		noSuchNote: {
			message: 'No such note in this channel.',
			code: 'NO_SUCH_NOTE',
			id: 'd98047be-2b12-4de8-a6b1-71b4d8c0f033',
		},
	},
} as const;

export const paramDef = {
	type: 'object',
	properties: {
		channelId: { type: 'string', format: 'misskey:id' },
		noteId: { type: 'string', format: 'misskey:id' },
	},
	required: ['channelId', 'noteId'],
} as const;

@Injectable()
export default class extends Endpoint<typeof meta, typeof paramDef> { // eslint-disable-line import/no-default-export
	constructor(
		@Inject(DI.channelsRepository)
		private channelsRepository: ChannelsRepository,

		@Inject(DI.notesRepository)
		private notesRepository: NotesRepository,

		private channelFederationService: ChannelFederationService,
		private roleService: RoleService,
	) {
		super(meta, paramDef, async (ps, me) => {
			const channel = await this.channelsRepository.findOneBy({ id: ps.channelId });
			if (channel == null) throw new ApiError(meta.errors.noSuchChannel);
			const iAmModerator = await this.roleService.isModerator(me);
			if (channel.userId !== me.id && !iAmModerator) throw new ApiError(meta.errors.accessDenied);

			const note = await this.notesRepository.findOneBy({ id: ps.noteId, channelId: channel.id });
			if (note == null) throw new ApiError(meta.errors.noSuchNote);

			await this.channelFederationService.removeNoteFromChannel(channel, note);
		});
	}
}
