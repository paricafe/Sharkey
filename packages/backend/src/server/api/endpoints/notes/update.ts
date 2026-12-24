/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { In } from 'typeorm';
import { Inject, Injectable } from '@nestjs/common';
import type { UsersRepository, NotesRepository, DriveFilesRepository, ChannelsRepository, PollsRepository } from '@/models/_.js';
import type { MiDriveFile } from '@/models/DriveFile.js';
import type { MiNote } from '@/models/Note.js';
import type { MiChannel } from '@/models/Channel.js';
import type { MiUser } from '@/models/User.js';
import type { Config } from '@/config.js';
import { Endpoint } from '@/server/api/endpoint-base.js';
import { NoteEntityService } from '@/core/entities/NoteEntityService.js';
import {
	NoteEditService,
	NOTE_CANNOT_CHANGE_VISIBILITY_ERROR_ID,
	NOTE_CANNOT_TOGGLE_POLL_ERROR_ID,
	NOTE_RESTRICTED_BY_ROLE_ERROR_ID,
} from '@/core/NoteEditService.js';
import { RoleService } from '@/core/RoleService.js';
import { UserService } from '@/core/UserService.js';
import { DI } from '@/di-symbols.js';
import { IdentifiableError } from '@/misc/identifiable-error.js';
import { TimeService } from '@/global/TimeService.js';
import { ApiError } from '../../error.js';

export const meta = {
	tags: ['notes'],

	requireCredential: true,

	prohibitMoved: true,

	limit: {
		type: 'bucket',
		size: 10,
		dripRate: 500,
	},

	kind: 'write:notes',

	res: {
		type: 'object',
		optional: false, nullable: false,
		properties: {
			updatedNote: {
				type: 'object',
				optional: false, nullable: false,
				ref: 'Note',
			},
		},
	},

	errors: {
		noSuchNote: {
			message: 'No such note.',
			code: 'NO_SUCH_NOTE',
			id: 'eef6c173-3010-4a23-8674-7c4fcaeba719',
		},
		youAreNotTheAuthor: {
			message: 'You are not the author of this note.',
			code: 'YOU_ARE_NOT_THE_AUTHOR',
			id: 'c6e61685-411d-43d0-b90a-a448d2539001',
		},
		maxLength: {
			message: 'You tried posting a note which is too long.',
			code: 'MAX_LENGTH',
			id: '3ac74a84-8fd5-4bb0-870f-01804f82ce16',
		},
		maxCwLength: {
			message: 'You tried posting a content warning which is too long.',
			code: 'MAX_CW_LENGTH',
			id: '7004c478-bda3-4b4f-acb2-4316398c9d52',
		},
		noSuchFile: {
			message: 'Some files are not found.',
			code: 'NO_SUCH_FILE',
			id: 'b6992544-63e7-67f0-fa7f-32444b1b5306',
		},
		cannotCreateAlreadyExpiredPoll: {
			message: 'Poll is already expired.',
			code: 'CANNOT_CREATE_ALREADY_EXPIRED_POLL',
			id: '04da457d-b083-4055-9082-955525eda5a5',
		},
		containsProhibitedWords: {
			message: 'Cannot post because it contains prohibited words.',
			code: 'CONTAINS_PROHIBITED_WORDS',
			id: 'aa6e01d3-a85c-669d-758a-76aab43af334',
		},
		containsTooManyMentions: {
			message: 'Cannot post because it exceeds the allowed number of mentions.',
			code: 'CONTAINS_TOO_MANY_MENTIONS',
			id: '4de0363a-3046-481b-9b0f-feff3e211025',
		},
		emptyNote: {
			message: 'Note cannot be empty.',
			code: 'EMPTY_NOTE',
			id: '0bc2a8d0-0a0a-4c8d-9382-53e425e496e4',
		},
		accessDenied: {
			message: 'Access denied.',
			code: 'ACCESS_DENIED',
			id: 'c4213199-8268-420e-9e69-9e2be34f4405',
		},
		restrictedByRole: {
			message: 'Restricted by role policy.',
			code: 'RESTRICTED_BY_ROLE',
			id: NOTE_RESTRICTED_BY_ROLE_ERROR_ID,
		},
		cannotChangeVisibility: {
			message: 'Note visibility can only be narrowed.',
			code: 'CANNOT_CHANGE_VISIBILITY',
			id: NOTE_CANNOT_CHANGE_VISIBILITY_ERROR_ID,
		},
		cannotTogglePoll: {
			message: 'Cannot add or remove a poll when editing a note.',
			code: 'CANNOT_TOGGLE_POLL',
			id: NOTE_CANNOT_TOGGLE_POLL_ERROR_ID,
		},
	},
} as const;

export const paramDef = {
	type: 'object',
	properties: {
		noteId: { type: 'string', format: 'misskey:id' },
		text: {
			type: 'string',
			nullable: true,
		},
		cw: { type: 'string', nullable: true },
		visibility: { type: 'string', enum: ['public', 'home', 'followers'] },
		fileIds: {
			type: 'array',
			uniqueItems: true,
			maxItems: 16,
			items: { type: 'string', format: 'misskey:id' },
		},
		fileComments: {
			type: 'array',
			maxItems: 16,
			items: {
				type: 'object',
				properties: {
					fileId: { type: 'string', format: 'misskey:id' },
					comment: { type: 'string', nullable: true, maxLength: 512 },
				},
				required: ['fileId', 'comment'],
			},
		},
		fileSensitives: {
			type: 'array',
			maxItems: 16,
			items: {
				type: 'object',
				properties: {
					fileId: { type: 'string', format: 'misskey:id' },
					isSensitive: { type: 'boolean' },
				},
				required: ['fileId', 'isSensitive'],
			},
		},
		poll: {
			type: 'object',
			nullable: true,
			properties: {
				choices: {
					type: 'array',
					uniqueItems: true,
					minItems: 2,
					maxItems: 10,
					items: { type: 'string', minLength: 1, maxLength: 150 },
				},
				multiple: { type: 'boolean' },
				expiresAt: { type: 'integer', nullable: true },
				expiredAfter: { type: 'integer', nullable: true, minimum: 1 },
			},
			required: ['choices'],
		},
	},
	required: ['noteId'],
} as const;

@Injectable()
export default class extends Endpoint<typeof meta, typeof paramDef> { // eslint-disable-line import/no-default-export
	constructor(
		@Inject(DI.config)
		private config: Config,

		@Inject(DI.usersRepository)
		private usersRepository: UsersRepository,

		@Inject(DI.notesRepository)
		private notesRepository: NotesRepository,

		@Inject(DI.driveFilesRepository)
		private driveFilesRepository: DriveFilesRepository,

		@Inject(DI.channelsRepository)
		private channelsRepository: ChannelsRepository,

		@Inject(DI.pollsRepository)
		private pollsRepository: PollsRepository,

		private noteEntityService: NoteEntityService,
		private noteEditService: NoteEditService,
		private readonly roleService: RoleService,
		private readonly timeService: TimeService,
		private readonly userService: UserService,
	) {
		super(meta, paramDef, async (ps, me, token) => {
			const existing = await this.notesRepository.findOneBy({ id: ps.noteId });
			if (existing == null) {
				throw new ApiError(meta.errors.noSuchNote);
			}
			if (existing.userId !== me.id) {
				throw new ApiError(meta.errors.youAreNotTheAuthor);
			}

			const nextText = ps.text !== undefined ? ps.text : existing.text;
			const nextCw = ps.cw !== undefined ? ps.cw : existing.cw;

			if (nextText && nextText.length > this.config.maxNoteLength) {
				throw new ApiError(meta.errors.maxLength);
			}
			if (nextCw && nextCw.length > this.config.maxCwLength) {
				throw new ApiError(meta.errors.maxCwLength);
			}

			const fileIds = ps.fileIds !== undefined ? ps.fileIds : existing.fileIds;
			let files: MiDriveFile[] = [];
			if (fileIds.length > 0) {
				files = await this.driveFilesRepository.createQueryBuilder('file')
					.where('file.userId = :userId AND file.id IN (:...fileIds)', {
						userId: me.id,
						fileIds,
					})
					.orderBy('array_position(ARRAY[:...fileIds], "id"::text)')
					.setParameters({ fileIds })
					.getMany();

				if (files.length !== fileIds.length) {
					throw new ApiError(meta.errors.noSuchFile);
				}
			}

			let visibleUsers: MiUser[] = [];
			if (existing.visibleUserIds.length > 0) {
				visibleUsers = await this.usersRepository.findBy({
					id: In(existing.visibleUserIds),
				});
			}

			const renote: MiNote | null = existing.renoteId
				? await this.notesRepository.findOneBy({ id: existing.renoteId })
				: null;
			const reply: MiNote | null = existing.replyId
				? await this.notesRepository.findOneBy({ id: existing.replyId })
				: null;
			const channel: MiChannel | null = existing.channelId
				? await this.channelsRepository.findOneBy({ id: existing.channelId })
				: null;

			let resolvedPoll: { choices: string[]; multiple: boolean; expiresAt: Date | null } | null | undefined;
			if (ps.poll !== undefined) {
				if (ps.poll != null) {
					let expiresAtMs = ps.poll.expiresAt ?? null;
					if (typeof expiresAtMs === 'number') {
						if (expiresAtMs < this.timeService.now) {
							throw new ApiError(meta.errors.cannotCreateAlreadyExpiredPoll);
						}
					} else if (typeof ps.poll.expiredAfter === 'number') {
						expiresAtMs = this.timeService.now + ps.poll.expiredAfter;
					}
					resolvedPoll = {
						choices: ps.poll.choices,
						multiple: ps.poll.multiple ?? false,
						expiresAt: expiresAtMs ? new Date(expiresAtMs) : null,
					};
				} else {
					resolvedPoll = null;
				}
			} else if (existing.hasPoll) {
				const existingPoll = await this.pollsRepository.findOneBy({ noteId: existing.id });
				if (existingPoll) {
					resolvedPoll = {
						choices: existingPoll.choices,
						multiple: existingPoll.multiple,
						expiresAt: existingPoll.expiresAt,
					};
				}
			}

			const trimmedText = nextText?.trim() ?? '';
			if (!trimmedText && files.length === 0 && resolvedPoll == null && renote == null) {
				throw new ApiError(meta.errors.emptyNote);
			}

			const hasFileComments = ps.fileComments != null && ps.fileComments.length > 0;
			const hasFileSensitives = ps.fileSensitives != null && ps.fileSensitives.length > 0;
			let changedFileComments: { fileId: string; comment: string | null }[] = [];
			let changedFileSensitives: { fileId: string; isSensitive: boolean }[] = [];
			if (hasFileComments || hasFileSensitives) {
				const commentIds = ps.fileComments?.map(e => e.fileId) ?? [];
				const sensitiveIds = ps.fileSensitives?.map(e => e.fileId) ?? [];
				if (new Set(commentIds).size !== commentIds.length || commentIds.some(id => !fileIds.includes(id))) {
					throw new ApiError(meta.errors.noSuchFile);
				}
				if (new Set(sensitiveIds).size !== sensitiveIds.length || sensitiveIds.some(id => !fileIds.includes(id))) {
					throw new ApiError(meta.errors.noSuchFile);
				}
				const fileById = new Map(files.map(f => [f.id, f]));
				if (hasFileComments) {
					changedFileComments = ps.fileComments!
						.map(e => ({ fileId: e.fileId, comment: e.comment != null && e.comment.length > 0 ? e.comment : null }))
						.filter(e => (fileById.get(e.fileId)!.comment ?? null) !== e.comment);
				}
				if (hasFileSensitives) {
					changedFileSensitives = ps.fileSensitives!
						.filter(e => Boolean(fileById.get(e.fileId)!.isSensitive) !== e.isSensitive);
				}
				if (changedFileComments.length > 0 || changedFileSensitives.length > 0) {
					if (token != null && !token.permission.includes('write:drive')) {
						throw new ApiError(meta.errors.accessDenied);
					}
					if (changedFileSensitives.some(e => !e.isSensitive) && (await this.roleService.getUserPolicies(me.id)).alwaysMarkNsfw) {
						throw new ApiError(meta.errors.restrictedByRole);
					}
				}
			}

			try {
				const updated = await this.noteEditService.edit(me, existing.id, {
					files,
					poll: resolvedPoll,
					text: trimmedText.length > 0 ? nextText : null,
					reply,
					renote,
					cw: nextCw || null,
					localOnly: existing.localOnly,
					reactionAcceptance: existing.reactionAcceptance,
					visibility: ps.visibility ?? existing.visibility,
					visibleUsers,
					channel,
					...(changedFileComments.length > 0 ? { fileComments: changedFileComments } : {}),
					...(changedFileSensitives.length > 0 ? { fileSensitives: changedFileSensitives } : {}),
				});

				this.userService.markUserActive(me, true);

				return {
					updatedNote: await this.noteEntityService.pack(updated, me),
				};
			} catch (e) {
				if (e instanceof IdentifiableError) {
					if (e.id === '689ee33f-f97c-479a-ac49-1b9f8140af99') {
						throw new ApiError(meta.errors.containsProhibitedWords);
					}
					if (e.id === '9f466dab-c856-48cd-9e65-ff90ff750580') {
						throw new ApiError(meta.errors.containsTooManyMentions);
					}
					if (e.id === NOTE_RESTRICTED_BY_ROLE_ERROR_ID) {
						throw new ApiError(meta.errors.restrictedByRole);
					}
					if (e.id === NOTE_CANNOT_CHANGE_VISIBILITY_ERROR_ID) {
						throw new ApiError(meta.errors.cannotChangeVisibility);
					}
					if (e.id === NOTE_CANNOT_TOGGLE_POLL_ERROR_ID) {
						throw new ApiError(meta.errors.cannotTogglePoll);
					}
				}
				throw e;
			}
		});
	}
}
