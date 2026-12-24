/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

export class AddPollSnapshotToNoteEdit1798100000004 {
	name = 'AddPollSnapshotToNoteEdit1798100000004';

	async up(queryRunner) {
		await queryRunner.query(`ALTER TABLE "note_edit" ADD COLUMN IF NOT EXISTS "poll" jsonb DEFAULT NULL`);
		await queryRunner.query(`ALTER TABLE "note_edit" ADD COLUMN IF NOT EXISTS "emojiUrls" jsonb DEFAULT NULL`);
	}

	async down(queryRunner) {
		await queryRunner.query(`ALTER TABLE "note_edit" DROP COLUMN IF EXISTS "emojiUrls"`);
		await queryRunner.query(`ALTER TABLE "note_edit" DROP COLUMN IF EXISTS "poll"`);
	}
}
