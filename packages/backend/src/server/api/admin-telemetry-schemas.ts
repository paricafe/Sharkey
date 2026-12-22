/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import {
	TELEMETRY_CLIENTS,
	TELEMETRY_NET_CLASSES,
	TELEMETRY_PLATFORMS,
} from '@/core/telemetry/client-telemetry-schema.js';
import { p, s } from '@/misc/schema-dsl.js';

export const rangeParam = p.en(['24h', '7d', '30d'] as const, { default: '7d' });
export const clientFilterParam = p.en(['all', 'all-pc', 'all-mobile', ...TELEMETRY_CLIENTS] as const, { default: 'all' });
export const platformFilterParam = p.en(['all', ...TELEMETRY_PLATFORMS] as const, { default: 'all' });
export const netClassFilterParam = p.en(['all', ...TELEMETRY_NET_CLASSES] as const, { default: 'all' });
export const versionFilterParam = p.str({ default: 'all', maxLength: 32 });

export const quantileSummarySchema = s.obj({
	count: s.int(),
	avg: s.num(),
	p50: s.num(),
	p75: s.num(),
	p95: s.num(),
	p99: s.num(),
	max: s.num(),
	lowConfidence: s.bool(),
});

export const headlineSchema = s.obj({
	bootFirstNote: quantileSummarySchema,
	lcp: quantileSummarySchema,
	clsX1000: quantileSummarySchema,
	navSwitch: quantileSummarySchema,
	inp: quantileSummarySchema,
	apiLatency: quantileSummarySchema,
	apiServer: quantileSummarySchema,
	apiNetwork: quantileSummarySchema,
	apiTotal: s.int(),
	apiErrorRatePct: s.num(),
	apiRetryRatePct: s.num(),
	apiTimeoutRatePct: s.num(),
	apiDedupSavedRatePct: s.num(),
	wsFgDisconnects: s.int(),
	wsProbeReconnects: s.int(),
	chunkFailCount: s.int(),
	uiCrashCount: s.int(),
	outboxRollbackCount: s.int(),
	jsHeapMb: quantileSummarySchema,
	storageUsageMb: quantileSummarySchema,
});

export const profileBucketSchema = s.obj({
	key: s.str(),
	count: s.int(),
});

export const hardwareProfileSchema = s.obj({
	os: s.arr(profileBucketSchema),
	browser: s.arr(profileBucketSchema),
	cpuTier: s.arr(profileBucketSchema),
	memTier: s.arr(profileBucketSchema),
});

export const budgetsSchema = s.obj({
	boot_first_note_ms_p75: s.num(),
	nav_switch_ms_p75: s.num(),
	inp_ms_p75: s.num(),
	cwv_lcp_ms_p75: s.num(),
	cwv_cls_x1000_p75: s.num(),
	api_latency_ms_p95: s.num(),
	api_error_rate_pct: s.num(),
	api_retry_rate_pct: s.num(),
	chunk_fail_count_24h: s.num(),
});

export const versionDiffItemSchema = s.obj({
	metric: s.str(),
	label: s.str(),
	unit: s.en(['ms', 'x1000', 'pct', 'count'] as const),
	stat: s.en(['p75', 'p95', 'rate', 'count'] as const),
	previous: s.num(),
	current: s.num(),
	deltaPct: s.numN(),
	previousSamples: s.int(),
	currentSamples: s.int(),
	lowConfidence: s.bool(),
	regressed: s.bool(),
});
