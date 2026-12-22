/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { isConcurrentIndexMigrationEnabled } from './js/migration-config.js';

function concurrentKeyword(queryRunner) {
	return isConcurrentIndexMigrationEnabled() && !queryRunner.isTransactionActive ? 'CONCURRENTLY' : '';
}

async function isValidIndex(queryRunner, name) {
	const rows = await queryRunner.query(
		'SELECT indisvalid FROM pg_index WHERE indexrelid = to_regclass($1)',
		[`"${name}"`],
	);
	return rows[0]?.indisvalid === true;
}

async function readNotePgroongaOptions(queryRunner) {
	for (const sourceIndex of ['IDX_note_search_text_id', 'IDX_f27f5d88941e57442be75ba9c8']) {
		const [row] = await queryRunner.query(`
			SELECT string_agg(format('%I = %L', option_name,
				CASE WHEN option_name IN ('normalizers_mapping', 'index_flags_mapping') THEN
					(SELECT COALESCE(jsonb_object_agg(
						CASE WHEN key = 'text' THEN 'note_search_text' ELSE key END, value
					), '{}'::jsonb) FROM jsonb_each(option_value::jsonb))::text
				ELSE option_value END
			), ', ' ORDER BY option_name = 'plugins' DESC, option_name) AS options
			FROM pg_class index_class
			INNER JOIN pg_am access_method ON access_method.oid = index_class.relam
			CROSS JOIN LATERAL pg_options_to_table(index_class.reloptions)
			WHERE index_class.oid = to_regclass($1)
				AND access_method.amname = 'pgroonga'
		`, [`"${sourceIndex}"`]);
		if (row?.options) {
			return `WITH (${row.options})`;
		}
	}
	return '';
}

export class PgroongaSearchInfrastructure1797400000000 {
	name = 'PgroongaSearchInfrastructure1797400000000';
	transaction = isConcurrentIndexMigrationEnabled() ? false : undefined;

	async up(queryRunner) {
		const concurrently = concurrentKeyword(queryRunner);

		// Only standalone leading mention tokens in replies are addressing metadata.
		await queryRunner.query(`
			CREATE OR REPLACE FUNCTION note_search_text(source text, reply_id text)
			RETURNS text LANGUAGE sql IMMUTABLE PARALLEL SAFE
			AS $$
				SELECT CASE WHEN reply_id IS NULL THEN source ELSE regexp_replace(
					source,
					'^[[:space:]]*(@[A-Za-z0-9_]([A-Za-z0-9_.-]*[A-Za-z0-9_])?(@[A-Za-z0-9_]([A-Za-z0-9_.-]*[A-Za-z0-9_])?(:[0-9]+)?)?([[:space:]]+|$))+',
					''
				) END
			$$
		`);

		if (!await isValidIndex(queryRunner, 'IDX_note_reaction_userId_id')) {
			await queryRunner.query(`DROP INDEX ${concurrently} IF EXISTS "IDX_note_reaction_userId_id"`);
			await queryRunner.query(`CREATE INDEX ${concurrently} "IDX_note_reaction_userId_id" ON "note_reaction" ("userId", "id" DESC)`);
			await queryRunner.query(`ANALYZE "note_reaction"`);
		}

		const extensions = await queryRunner.query(`SELECT 1 FROM pg_extension WHERE extname = 'pgroonga'`);
		if (extensions.length === 0) return;

		if (!await isValidIndex(queryRunner, 'IDX_065d4d8f3b5adb4a08841eae3c')) {
			await queryRunner.query(`DROP INDEX ${concurrently} IF EXISTS "IDX_065d4d8f3b5adb4a08841eae3c"`);
			await queryRunner.query(`CREATE INDEX ${concurrently} "IDX_065d4d8f3b5adb4a08841eae3c" ON "user" USING pgroonga ("name" pgroonga_varchar_full_text_search_ops_v2)`);
		}

		if (!await isValidIndex(queryRunner, 'IDX_fcb770976ff8240af5799e3ffc')) {
			await queryRunner.query(`DROP INDEX ${concurrently} IF EXISTS "IDX_fcb770976ff8240af5799e3ffc"`);
			await queryRunner.query(`CREATE INDEX ${concurrently} "IDX_fcb770976ff8240af5799e3ffc" ON "user_profile" USING pgroonga ("description" pgroonga_varchar_full_text_search_ops_v2)`);
		}

		const noteOptions = await readNotePgroongaOptions(queryRunner);
		await queryRunner.query(`DROP INDEX ${concurrently} IF EXISTS "IDX_note_search_text_id"`);

		if (!await isValidIndex(queryRunner, 'IDX_note_search_text')) {
			await queryRunner.query(`DROP INDEX ${concurrently} IF EXISTS "IDX_note_search_text"`);
			await queryRunner.query(`
				CREATE INDEX ${concurrently} "IDX_note_search_text" ON "note"
				USING pgroonga (note_search_text("text", "replyId")) ${noteOptions}
			`);
		}

		// Drop legacy single-column note PGroonga indexes only after IDX_note_search_text is ready.
		await queryRunner.query(`DROP INDEX ${concurrently} IF EXISTS "IDX_f27f5d88941e57442be75ba9c8"`);
		await queryRunner.query(`DROP INDEX ${concurrently} IF EXISTS "IDX_7cc8d9b0ee7861b4e5dc86ad85"`);
	}

	async down(queryRunner) {
		const concurrently = concurrentKeyword(queryRunner);
		const extensions = await queryRunner.query(`SELECT 1 FROM pg_extension WHERE extname = 'pgroonga'`);

		if (extensions.length > 0) {
			if (!await isValidIndex(queryRunner, 'IDX_f27f5d88941e57442be75ba9c8')) {
				await queryRunner.query(`DROP INDEX ${concurrently} IF EXISTS "IDX_f27f5d88941e57442be75ba9c8"`);
				await queryRunner.query(`CREATE INDEX ${concurrently} "IDX_f27f5d88941e57442be75ba9c8" ON "note" USING pgroonga ("text")`);
			}
			if (!await isValidIndex(queryRunner, 'IDX_7cc8d9b0ee7861b4e5dc86ad85')) {
				await queryRunner.query(`DROP INDEX ${concurrently} IF EXISTS "IDX_7cc8d9b0ee7861b4e5dc86ad85"`);
				await queryRunner.query(`CREATE INDEX ${concurrently} "IDX_7cc8d9b0ee7861b4e5dc86ad85" ON "note" USING pgroonga ("cw")`);
			}
			await queryRunner.query(`DROP INDEX ${concurrently} IF EXISTS "IDX_note_search_text"`);
		}

		await queryRunner.query(`DROP INDEX ${concurrently} IF EXISTS "IDX_note_reaction_userId_id"`);
		await queryRunner.query(`DROP FUNCTION IF EXISTS note_search_text(text, text)`);
	}
}
