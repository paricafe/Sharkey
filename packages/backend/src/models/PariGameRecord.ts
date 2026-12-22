/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Column, PrimaryColumn, Index, ManyToOne, JoinColumn, Entity } from 'typeorm';
import { MiUser } from './User.js';
import { id } from './util/id.js';

@Entity('pari_game_record')
@Index('IDX_pari_game_record_gameId_weekKey_score', ['gameId', 'weekKey', 'score'])
@Index('IDX_pari_game_record_gameId_score', ['gameId', 'score'])
@Index('IDX_pari_game_record_gameId_userId_weekKey', ['gameId', 'userId', 'weekKey'])
export class MiPariGameRecord {
	@PrimaryColumn(id()) public id: string;
	@Column('varchar', { length: 64 }) public gameId: string;
	@Index('IDX_pari_game_record_userId')
	@Column(id()) public userId: MiUser['id'];
	@ManyToOne(() => MiUser, { onDelete: 'CASCADE' })
	@JoinColumn( { name: 'userId', referencedColumnName: 'id', foreignKeyConstraintName: 'FK_pari_game_record_userId' })
	public user: MiUser | null;
	@Column('integer') public score: number;
	@Column('integer', { default: 0 }) public nearMisses: number;
	@Column('integer', { default: 0 }) public durationMs: number;
	@Column('varchar', { length: 16 }) public weekKey: string;
	@Column('timestamp with time zone') public playedAt: Date;
}
