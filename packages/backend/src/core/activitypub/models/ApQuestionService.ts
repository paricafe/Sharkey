/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Inject, Injectable } from '@nestjs/common';
import { UnrecoverableError } from 'bullmq';
import { DI } from '@/di-symbols.js';
import type { UsersRepository, NotesRepository, PollsRepository } from '@/models/_.js';
import type { Config } from '@/config.js';
import { MiNote } from '@/models/Note.js';
import { MiPoll } from '@/models/Poll.js';
import type { IPoll } from '@/models/Poll.js';
import { MiPollVote } from '@/models/PollVote.js';
import type { MiRemoteUser } from '@/models/User.js';
import type Logger from '@/logger.js';
import { IdentifiableError } from '@/misc/identifiable-error.js';
import { UtilityService } from '@/core/UtilityService.js';
import { CacheService } from '@/core/CacheService.js';
import { NOTE_CANNOT_CHANGE_VISIBILITY_ERROR_ID, hasNarrowerNoteAudience } from '@/core/NoteEditService.js';
import { bindThis } from '@/decorators.js';
import { getApId, getApType, getNullableApId, getOneApId, isQuestion } from '../type.js';
import { ApAudienceService } from '../ApAudienceService.js';
import { ApLoggerService } from '../ApLoggerService.js';
import { ApResolverService } from '../ApResolverService.js';
import type { Resolver } from '../ApResolverService.js';
import type { IObject } from '../type.js';

@Injectable()
export class ApQuestionService {
	private logger: Logger;

	constructor(
		@Inject(DI.config)
		private config: Config,

		@Inject(DI.usersRepository)
		private usersRepository: UsersRepository,

		@Inject(DI.notesRepository)
		private notesRepository: NotesRepository,

		@Inject(DI.pollsRepository)
		private pollsRepository: PollsRepository,

		private apResolverService: ApResolverService,
		private apLoggerService: ApLoggerService,
		private utilityService: UtilityService,
		private readonly cacheService: CacheService,
		private readonly apAudienceService: ApAudienceService,
	) {
		this.logger = this.apLoggerService.logger;
	}

	@bindThis
	public async extractPollFromQuestion(source: string | IObject, resolver?: Resolver): Promise<IPoll> {
		// eslint-disable-next-line no-param-reassign
		if (resolver == null) resolver = this.apResolverService.createResolver();

		const question = await resolver.resolve(source);
		if (!isQuestion(question)) throw new UnrecoverableError(`invalid type ${getApType(question)}: ${getNullableApId(question)}`);

		const multiple = question.oneOf === undefined;
		if (multiple && question.anyOf === undefined) throw new UnrecoverableError(`invalid question - neither oneOf nor anyOf is defined: ${getNullableApId(question)}`);

		const expiresAt = question.endTime ? new Date(question.endTime) : question.closed ? new Date(question.closed) : null;

		const choices = question[multiple ? 'anyOf' : 'oneOf']
			?.map((x) => x.name)
			.filter(x => x != null)
			?? [];

		const votes = question[multiple ? 'anyOf' : 'oneOf']?.map((x) => x.replies?.totalItems ?? x._misskey_votes ?? 0);

		return { choices, votes, multiple, expiresAt };
	}

	@bindThis
	public async hasNarrowerAudience(object: IObject, actor: MiRemoteUser, resolver?: Resolver): Promise<boolean> {
		const uri = getNullableApId(object);
		if (!uri) return false;
		const note = await this.notesRepository.findOneBy({ uri });
		if (!note) return false;
		const audience = await this.apAudienceService.parseAudience(actor, object.to, object.cc, resolver);
		return hasNarrowerNoteAudience(
			note.visibility,
			note.visibleUserIds,
			audience.visibility,
			audience.visibleUsers.map(u => u.id),
			note.userId,
		);
	}

	/**
	 * Update votes of Question
	 * @param uri URI of AP Question object
	 * @returns true if updated
	 */
	@bindThis
	public async updateQuestion(value: string | IObject, actor?: MiRemoteUser, resolver?: Resolver): Promise<boolean> {
		const uri = getApId(value);

		// URIがこのサーバーを指しているならスキップ
		if (this.utilityService.isUriLocal(uri)) throw new Error(`uri points local: ${uri}`);

		const note = await this.notesRepository.findOneBy({ uri });
		if (note == null) throw new Error(`Question is not registered (no note): ${uri}`);

		const user = await this.cacheService.findUserById(note.userId);

		// resolve new Question object
		// eslint-disable-next-line no-param-reassign
		if (resolver == null) resolver = this.apResolverService.createResolver();
		const question = await resolver.resolve(value);

		if (!isQuestion(question)) throw new UnrecoverableError(`object ${getApType(question)} is not a Question: ${uri}`);

		const attribution = (question.attributedTo) ? getOneApId(question.attributedTo) : user.uri;
		const attributionMatchesExisting = attribution === user.uri;
		const actorMatchesAttribution = (actor) ? attribution === actor.uri : true;

		if (!attributionMatchesExisting || !actorMatchesAttribution) {
			throw new UnrecoverableError(`Refusing to ingest update for poll by different user: ${uri}`);
		}

		const apChoices = question.oneOf ?? question.anyOf;
		if (apChoices == null) throw new UnrecoverableError(`poll has no choices: ${uri}`);

		const nextMultiple = question.oneOf === undefined;
		const nextChoices = apChoices.map(ap => ap.name).filter((x): x is string => x != null);
		const nextExpiresAt = question.endTime ? new Date(question.endTime) : question.closed ? new Date(question.closed) : null;
		const remoteOwner = actor ?? (user.host != null ? (user as MiRemoteUser) : null);
		const parsedAudience = remoteOwner
			? await this.apAudienceService.parseAudience(remoteOwner, question.to, question.cc, resolver)
			: null;

		return await this.pollsRepository.manager.transaction(async (manager) => {
			const lockedNote = await manager.getRepository(MiNote)
				.createQueryBuilder('note')
				.setLock('for_no_key_update')
				.where('note.id = :id', { id: note.id })
				.getOne();
			if (lockedNote == null) throw new Error(`Question is not registered (no note): ${uri}`);

			if (
				parsedAudience
				&& hasNarrowerNoteAudience(
					lockedNote.visibility,
					lockedNote.visibleUserIds,
					parsedAudience.visibility,
					parsedAudience.visibleUsers.map(u => u.id),
					lockedNote.userId,
				)
			) {
				throw new IdentifiableError(
					NOTE_CANNOT_CHANGE_VISIBILITY_ERROR_ID,
					`Refusing to update Question poll before audience narrowing (${lockedNote.visibility} -> ${parsedAudience.visibility}): ${uri}`,
				);
			}

			const lockedPoll = await manager.getRepository(MiPoll)
				.createQueryBuilder('poll')
				.setLock('pessimistic_write')
				.where('poll.noteId = :noteId', { noteId: note.id })
				.getOne();
			if (lockedPoll == null) throw new Error(`Question is not registered (no poll): ${uri}`);

			const choicesOrMultipleChanged =
				nextMultiple !== lockedPoll.multiple ||
				nextChoices.length !== lockedPoll.choices.length ||
				nextChoices.some((c, i) => c !== lockedPoll.choices[i]);

			let changed = false;
			const nextVotes = choicesOrMultipleChanged ? new Array(nextChoices.length).fill(0) : [...lockedPoll.votes];

			for (let i = 0; i < nextChoices.length; i++) {
				const choice = nextChoices[i];
				const newCount = apChoices.filter(ap => ap.name === choice).at(0)?.replies?.totalItems;
				if (newCount == null || !(Number.isInteger(newCount) && newCount >= 0)) {
					if (choicesOrMultipleChanged) continue;
					throw new UnrecoverableError(`invalid newCount: ${newCount} in ${uri}`);
				}
				if (choicesOrMultipleChanged || nextVotes[i] <= newCount) {
					if (nextVotes[i] !== newCount) changed = true;
					nextVotes[i] = newCount;
				}
			}

			const expiresAtChanged = (lockedPoll.expiresAt?.getTime() ?? null) !== (nextExpiresAt?.getTime() ?? null);
			if (choicesOrMultipleChanged || expiresAtChanged) changed = true;

			if (choicesOrMultipleChanged) {
				await manager.getRepository(MiPollVote).delete({ noteId: note.id });
			}
			await manager.getRepository(MiPoll).update({ noteId: note.id }, {
				choices: nextChoices,
				multiple: nextMultiple,
				expiresAt: nextExpiresAt,
				votes: nextVotes,
			});

			return changed;
		});
	}
}
