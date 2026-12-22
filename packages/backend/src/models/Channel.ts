/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { PrimaryColumn, Entity, Index, JoinColumn, Column, ManyToOne } from 'typeorm';
import { id } from './util/id.js';
import { MiUser } from './User.js';
import { MiDriveFile } from './DriveFile.js';

export type ChannelPostPolicy = 'open' | 'followers' | 'local_only';

@Entity('channel')
@Index('IDX_channel_handleLower', ['handleLower'], { unique: true, where: '"handleLower" IS NOT NULL' })
export class MiChannel {
	@PrimaryColumn(id())
	public id: string;

	@Index()
	@Column('timestamp with time zone', {
		nullable: true,
	})
	public lastNotedAt: Date | null;

	@Index()
	@Column({
		...id(),
		nullable: true,
		comment: 'The owner ID.',
	})
	public userId: MiUser['id'] | null;

	@ManyToOne(type => MiUser, {
		onDelete: 'SET NULL',
	})
	@JoinColumn()
	public user: MiUser | null;

	@Column('varchar', {
		length: 128,
		comment: 'The name of the Channel.',
	})
	public name: string;

	@Column('varchar', {
		length: 2048, nullable: true,
		comment: 'The description of the Channel.',
	})
	public description: string | null;

	@Column({
		...id(),
		nullable: true,
		comment: 'The ID of banner Channel.',
	})
	public bannerId: MiDriveFile['id'] | null;

	@ManyToOne(type => MiDriveFile, {
		onDelete: 'SET NULL',
	})
	@JoinColumn()
	public banner: MiDriveFile | null;

	@Column({
		...id(),
		nullable: true,
		comment: 'The ID of avatar DriveFile for federated Channel actor.',
	})
	public avatarId: MiDriveFile['id'] | null;

	@ManyToOne(type => MiDriveFile, {
		onDelete: 'SET NULL',
	})
	@JoinColumn()
	public avatar: MiDriveFile | null;

	@Column('varchar', {
		array: true, length: 128, default: '{}',
	})
	public pinnedNoteIds: string[];

	@Column('varchar', {
		length: 16,
		default: '#86b300',
	})
	public color: string;

	@Index()
	@Column('boolean', {
		default: false,
	})
	public isArchived: boolean;

	@Index()
	@Column('integer', {
		default: 0,
		comment: 'The count of notes.',
	})
	public notesCount: number;

	@Index()
	@Column('integer', {
		default: 0,
		comment: 'The count of users.',
	})
	public usersCount: number;

	@Column('boolean', {
		default: false,
	})
	public isSensitive: boolean;

	@Column('boolean', {
		default: true,
	})
	public allowRenoteToExternal: boolean;

	@Index()
	@Column('boolean', {
		default: false,
		comment: 'Whether public notes in this channel are broadcast to local/hybrid/global timelines and author followers.',
	})
	public broadcastToPublicTimeline: boolean;

	@Index()
	@Column('boolean', {
		default: false,
	})
	public federationEnabled: boolean;

	@Column('varchar', {
		length: 64,
		nullable: true,
		comment: 'ActivityPub Group handle (ch_<slug>).',
	})
	public handle: string | null;

	@Column('varchar', {
		length: 64,
		nullable: true,
		comment: 'Lowercased ActivityPub Group handle.',
	})
	public handleLower: string | null;

	@Column('varchar', {
		length: 32,
		default: 'followers',
		comment: 'Inbound remote post policy.',
	})
	public postPolicy: ChannelPostPolicy;

	@Column('text', {
		nullable: true,
		comment: 'ActivityPub Group RSA public key PEM.',
	})
	public publicKeyPem: string | null;

	@Column('text', {
		nullable: true,
		comment: 'ActivityPub Group RSA private key PEM.',
	})
	public privateKeyPem: string | null;
}
