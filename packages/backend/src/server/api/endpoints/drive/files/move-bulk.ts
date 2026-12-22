/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { In } from 'typeorm';
import { Inject, Injectable } from '@nestjs/common';
import type { DriveFilesRepository } from '@/models/_.js';
import { Endpoint } from '@/server/api/endpoint-base.js';
import { DI } from '@/di-symbols.js';
import { DriveService } from '@/core/DriveService.js';
import { ApiError } from '../../../error.js';

export const meta = {
	tags: ['drive'],

	requireCredential: true,

	kind: 'write:drive',

	errors: {
		noSuchFolder: {
			message: 'No such folder.',
			code: 'NO_SUCH_FOLDER',
			id: 'ea8fb7a5-af77-4a08-b608-c0218176cd73',
		},
	},
} as const;

export const paramDef = {
	type: 'object',
	properties: {
		fileIds: {
			type: 'array',
			uniqueItems: true,
			minItems: 1,
			maxItems: 100,
			items: { type: 'string', format: 'misskey:id' },
		},
		folderId: { type: 'string', format: 'misskey:id', nullable: true },
	},
	required: ['fileIds'],
} as const;

@Injectable()
export default class extends Endpoint<typeof meta, typeof paramDef> { // eslint-disable-line import/no-default-export
	constructor(
		@Inject(DI.driveFilesRepository)
		private driveFilesRepository: DriveFilesRepository,

		private driveService: DriveService,
	) {
		super(meta, paramDef, async (ps, me) => {
			const files = await this.driveFilesRepository.findBy({
				id: In(ps.fileIds),
				userId: me.id,
			});

			for (const file of files) {
				try {
					await this.driveService.updateFile(file, {
						folderId: ps.folderId ?? null,
					}, me);
				} catch (e) {
					if (e instanceof DriveService.NoSuchFolderError) {
						throw new ApiError(meta.errors.noSuchFolder);
					}
					throw e;
				}
			}
		});
	}
}
