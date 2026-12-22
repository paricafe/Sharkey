/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { PrimaryColumn, Entity, Index, JoinColumn, Column, ManyToOne } from 'typeorm';
import { id } from './util/id.js';
import { MiChannel } from './Channel.js';
import { MiUser } from './User.js';

@Entity('channel_block')
@Index('IDX_channel_block_channelId_userId', ['channelId', 'userId'], { unique: true, where: '"userId" IS NOT NULL' })
@Index('IDX_channel_block_channelId_host', ['channelId', 'host'], { unique: true, where: '"host" IS NOT NULL' })
export class MiChannelBlock {
	@PrimaryColumn(id())
	public id: string;

	@Index()
	@Column(id())
	public channelId: MiChannel['id'];

	@ManyToOne(type => MiChannel, {
		onDelete: 'CASCADE',
	})
	@JoinColumn()
	public channel: MiChannel | null;

	@Index()
	@Column({
		...id(),
		nullable: true,
	})
	public userId: MiUser['id'] | null;

	@ManyToOne(type => MiUser, {
		onDelete: 'CASCADE',
		nullable: true,
	})
	@JoinColumn()
	public user: MiUser | null;

	@Index()
	@Column('varchar', {
		length: 128,
		nullable: true,
	})
	public host: string | null;
}
