/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

export class ChannelFederationAndQuietMode1797500000000 {
	name = 'ChannelFederationAndQuietMode1797500000000';

	async up(queryRunner) {
		await queryRunner.query(`ALTER TABLE "channel" ADD COLUMN IF NOT EXISTS "avatarId" character varying(32)`);
		await queryRunner.query(`ALTER TABLE "channel" ADD COLUMN IF NOT EXISTS "broadcastToPublicTimeline" boolean NOT NULL DEFAULT false`);
		await queryRunner.query(`ALTER TABLE "channel" ADD COLUMN IF NOT EXISTS "federationEnabled" boolean NOT NULL DEFAULT false`);
		await queryRunner.query(`ALTER TABLE "channel" ADD COLUMN IF NOT EXISTS "handle" character varying(64)`);
		await queryRunner.query(`ALTER TABLE "channel" ADD COLUMN IF NOT EXISTS "handleLower" character varying(64)`);
		await queryRunner.query(`ALTER TABLE "channel" ADD COLUMN IF NOT EXISTS "postPolicy" character varying(32) NOT NULL DEFAULT 'followers'`);
		await queryRunner.query(`ALTER TABLE "channel" ADD COLUMN IF NOT EXISTS "publicKeyPem" text`);
		await queryRunner.query(`ALTER TABLE "channel" ADD COLUMN IF NOT EXISTS "privateKeyPem" text`);

		await queryRunner.query(`
			DO $$
			BEGIN
				IF NOT EXISTS (
					SELECT 1 FROM pg_constraint WHERE conname = 'FK_d45ca2344435917ba0db6a1e36c'
				) AND NOT EXISTS (
					SELECT 1 FROM pg_constraint WHERE conname = 'FK_channel_avatarId'
				) THEN
					ALTER TABLE "channel" ADD CONSTRAINT "FK_d45ca2344435917ba0db6a1e36c"
						FOREIGN KEY ("avatarId") REFERENCES "drive_file"("id") ON DELETE SET NULL ON UPDATE NO ACTION;
				END IF;
			END $$
		`);

		await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_6c216d138d39b038c719887c20" ON "channel" ("federationEnabled")`);
		await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_37cdee642fc16b103057bbf8bb" ON "channel" ("broadcastToPublicTimeline")`);
		await queryRunner.query(`CREATE UNIQUE INDEX IF NOT EXISTS "IDX_channel_handleLower" ON "channel" ("handleLower") WHERE "handleLower" IS NOT NULL`);

		await queryRunner.query(`
			CREATE TABLE IF NOT EXISTS "channel_block" (
				"id" character varying(32) NOT NULL,
				"channelId" character varying(32) NOT NULL,
				"userId" character varying(32),
				"host" character varying(128),
				CONSTRAINT "PK_74a41a4c5d3655de7805853b13e" PRIMARY KEY ("id")
			)
		`);
		await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_61a1b22facdd5c7c5279cd9310" ON "channel_block" ("channelId")`);
		await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_dedb166591818c8ae80c423085" ON "channel_block" ("userId")`);
		await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_dc81e24613234bb32e770e570d" ON "channel_block" ("host")`);
		await queryRunner.query(`CREATE UNIQUE INDEX IF NOT EXISTS "IDX_channel_block_channelId_userId" ON "channel_block" ("channelId", "userId") WHERE "userId" IS NOT NULL`);
		await queryRunner.query(`CREATE UNIQUE INDEX IF NOT EXISTS "IDX_channel_block_channelId_host" ON "channel_block" ("channelId", "host") WHERE "host" IS NOT NULL`);

		await queryRunner.query(`
			DO $$
			BEGIN
				IF NOT EXISTS (
					SELECT 1 FROM pg_constraint WHERE conname = 'FK_61a1b22facdd5c7c5279cd93106'
				) AND NOT EXISTS (
					SELECT 1 FROM pg_constraint WHERE conname = 'FK_channel_block_channelId'
				) THEN
					ALTER TABLE "channel_block" ADD CONSTRAINT "FK_61a1b22facdd5c7c5279cd93106"
						FOREIGN KEY ("channelId") REFERENCES "channel"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
				END IF;
				IF NOT EXISTS (
					SELECT 1 FROM pg_constraint WHERE conname = 'FK_dedb166591818c8ae80c4230851'
				) AND NOT EXISTS (
					SELECT 1 FROM pg_constraint WHERE conname = 'FK_channel_block_userId'
				) THEN
					ALTER TABLE "channel_block" ADD CONSTRAINT "FK_dedb166591818c8ae80c4230851"
						FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
				END IF;
			END $$
		`);

		await queryRunner.query(`COMMENT ON COLUMN "channel"."avatarId" IS 'The ID of avatar DriveFile for federated Channel actor.'`);
		await queryRunner.query(`COMMENT ON COLUMN "channel"."broadcastToPublicTimeline" IS 'Whether public notes in this channel are broadcast to local/hybrid/global timelines and author followers.'`);
		await queryRunner.query(`COMMENT ON COLUMN "channel"."handle" IS 'ActivityPub Group handle (ch_<slug>).'`);
		await queryRunner.query(`COMMENT ON COLUMN "channel"."handleLower" IS 'Lowercased ActivityPub Group handle.'`);
		await queryRunner.query(`COMMENT ON COLUMN "channel"."postPolicy" IS 'Inbound remote post policy.'`);
		await queryRunner.query(`COMMENT ON COLUMN "channel"."publicKeyPem" IS 'ActivityPub Group RSA public key PEM.'`);
		await queryRunner.query(`COMMENT ON COLUMN "channel"."privateKeyPem" IS 'ActivityPub Group RSA private key PEM.'`);

		// Quiet channels (broadcastToPublicTimeline = false) use home visibility so public timelines never leak quiet-channel notes.
		await queryRunner.query(`UPDATE "note" AS n SET "visibility" = 'home' FROM "channel" AS c WHERE n."channelId" = c."id" AND n."visibility" = 'public' AND c."broadcastToPublicTimeline" = FALSE`);
		await queryRunner.query(`UPDATE "poll" AS p SET "noteVisibility" = 'home' FROM "channel" AS c WHERE p."channelId" = c."id" AND p."noteVisibility" = 'public' AND c."broadcastToPublicTimeline" = FALSE`);
	}

	async down(queryRunner) {
		await queryRunner.query(`ALTER TABLE "channel_block" DROP CONSTRAINT IF EXISTS "FK_dedb166591818c8ae80c4230851"`);
		await queryRunner.query(`ALTER TABLE "channel_block" DROP CONSTRAINT IF EXISTS "FK_61a1b22facdd5c7c5279cd93106"`);
		await queryRunner.query(`DROP INDEX IF EXISTS "public"."IDX_channel_block_channelId_host"`);
		await queryRunner.query(`DROP INDEX IF EXISTS "public"."IDX_channel_block_channelId_userId"`);
		await queryRunner.query(`DROP INDEX IF EXISTS "public"."IDX_dc81e24613234bb32e770e570d"`);
		await queryRunner.query(`DROP INDEX IF EXISTS "public"."IDX_dedb166591818c8ae80c423085"`);
		await queryRunner.query(`DROP INDEX IF EXISTS "public"."IDX_61a1b22facdd5c7c5279cd9310"`);
		await queryRunner.query(`DROP TABLE IF EXISTS "channel_block"`);

		await queryRunner.query(`DROP INDEX IF EXISTS "public"."IDX_channel_handleLower"`);
		await queryRunner.query(`DROP INDEX IF EXISTS "public"."IDX_37cdee642fc16b103057bbf8bb"`);
		await queryRunner.query(`DROP INDEX IF EXISTS "public"."IDX_6c216d138d39b038c719887c20"`);
		await queryRunner.query(`ALTER TABLE "channel" DROP CONSTRAINT IF EXISTS "FK_d45ca2344435917ba0db6a1e36c"`);
		await queryRunner.query(`ALTER TABLE "channel" DROP COLUMN IF EXISTS "privateKeyPem"`);
		await queryRunner.query(`ALTER TABLE "channel" DROP COLUMN IF EXISTS "publicKeyPem"`);
		await queryRunner.query(`ALTER TABLE "channel" DROP COLUMN IF EXISTS "postPolicy"`);
		await queryRunner.query(`ALTER TABLE "channel" DROP COLUMN IF EXISTS "handleLower"`);
		await queryRunner.query(`ALTER TABLE "channel" DROP COLUMN IF EXISTS "handle"`);
		await queryRunner.query(`ALTER TABLE "channel" DROP COLUMN IF EXISTS "federationEnabled"`);
		await queryRunner.query(`ALTER TABLE "channel" DROP COLUMN IF EXISTS "broadcastToPublicTimeline"`);
		await queryRunner.query(`ALTER TABLE "channel" DROP COLUMN IF EXISTS "avatarId"`);
	}
}
