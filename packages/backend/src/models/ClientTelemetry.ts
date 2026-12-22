/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { Column, PrimaryColumn, Index, Entity } from 'typeorm';

@Entity('client_telemetry_histogram_hourly')
@Index('IDX_client_telemetry_histogram_hourly_metric_bucketHour', ['metric', 'bucketHour'])
export class MiClientTelemetryHistogramHourly {
	@PrimaryColumn('timestamp with time zone', { primaryKeyConstraintName: 'PK_client_telemetry_histogram_hourly' }) public bucketHour: Date;
	@PrimaryColumn('varchar', { length: 24, primaryKeyConstraintName: 'PK_client_telemetry_histogram_hourly' }) public client: string;
	@PrimaryColumn('varchar', { length: 32, primaryKeyConstraintName: 'PK_client_telemetry_histogram_hourly' }) public version: string;
	@PrimaryColumn('varchar', { length: 40, primaryKeyConstraintName: 'PK_client_telemetry_histogram_hourly' }) public metric: string;
	@PrimaryColumn('varchar', { length: 48, primaryKeyConstraintName: 'PK_client_telemetry_histogram_hourly' }) public scope: string;
	@PrimaryColumn('varchar', { length: 20, primaryKeyConstraintName: 'PK_client_telemetry_histogram_hourly' }) public platform: string;
	@PrimaryColumn('varchar', { length: 12, primaryKeyConstraintName: 'PK_client_telemetry_histogram_hourly' }) public netClass: string;
	@Column('integer', { default: 0 }) public sampleCount: number;
	@Column('bigint', { default: 0 }) public valueSum: string;
	@Column('integer', { default: 0 }) public valueMax: number;
	@Column('integer', { array: true, default: '{}' }) public bins: number[];
}

@Entity('client_telemetry_counter_hourly')
@Index('IDX_client_telemetry_counter_hourly_metric_bucketHour', ['metric', 'bucketHour'])
export class MiClientTelemetryCounterHourly {
	@PrimaryColumn('timestamp with time zone', { primaryKeyConstraintName: 'PK_client_telemetry_counter_hourly' }) public bucketHour: Date;
	@PrimaryColumn('varchar', { length: 24, primaryKeyConstraintName: 'PK_client_telemetry_counter_hourly' }) public client: string;
	@PrimaryColumn('varchar', { length: 32, primaryKeyConstraintName: 'PK_client_telemetry_counter_hourly' }) public version: string;
	@PrimaryColumn('varchar', { length: 40, primaryKeyConstraintName: 'PK_client_telemetry_counter_hourly' }) public metric: string;
	@PrimaryColumn('varchar', { length: 48, primaryKeyConstraintName: 'PK_client_telemetry_counter_hourly' }) public scope: string;
	@PrimaryColumn('varchar', { length: 20, primaryKeyConstraintName: 'PK_client_telemetry_counter_hourly' }) public platform: string;
	@PrimaryColumn('varchar', { length: 12, primaryKeyConstraintName: 'PK_client_telemetry_counter_hourly' }) public netClass: string;
	@Column('bigint', { default: 0 }) public totalCount: string;
}
