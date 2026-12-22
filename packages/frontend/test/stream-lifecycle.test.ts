/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { EventEmitter } from 'eventemitter3';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { attachStreamLifecycle, IDLE_PROBE_INTERVAL_MS, IDLE_PROBE_TIMEOUT_MS, RESUME_DISCONNECT_GRACE_MS } from '@/stream.js';
import type { StreamLifecycleTarget } from '@/stream.js';

function createTarget() {
	const bus = new EventEmitter<'_connected_' | '_disconnected_' | '_pong_'>();
	const target = {
		state: 'connected' as 'initializing' | 'reconnecting' | 'connected',
		lastActivityAt: 1_000,
		ping: vi.fn(),
		heartbeat: vi.fn(),
		reconnect: vi.fn(),
		on: (ev: '_connected_' | '_disconnected_' | '_pong_', fn: () => void) => bus.on(ev, fn),
		off: (ev: '_connected_' | '_disconnected_' | '_pong_', fn: () => void) => bus.off(ev, fn),
		emit: (ev: '_connected_' | '_disconnected_' | '_pong_') => bus.emit(ev),
	};
	return target;
}

describe('attachStreamLifecycle', () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	test('probes idle connections with ping and forces reconnect on pong timeout', () => {
		let now = 1_000;
		const target = createTarget();
		const detach = attachStreamLifecycle(target as unknown as StreamLifecycleTarget, {
			now: () => now,
			getVisibilityState: () => 'visible',
			isOnline: () => true,
		});

		expect(target.ping).toHaveBeenCalledTimes(1);
		target.lastActivityAt = now;
		target.emit('_pong_');

		now += IDLE_PROBE_INTERVAL_MS + 100;
		vi.advanceTimersByTime(IDLE_PROBE_INTERVAL_MS + 100);
		expect(target.ping).toHaveBeenCalledTimes(2);

		now += IDLE_PROBE_TIMEOUT_MS + 100;
		vi.advanceTimersByTime(IDLE_PROBE_TIMEOUT_MS + 100);
		expect(target.reconnect).toHaveBeenCalledTimes(1);

		detach();
	});

	test('suppresses wake-time disconnect telemetry skew within grace window and pauses timers when hidden', () => {
		let now = 10_000;
		let visibility: DocumentVisibilityState = 'visible';
		let onVisChange = null as (() => void) | null;
		const target = createTarget();

		const detach = attachStreamLifecycle(target as unknown as StreamLifecycleTarget, {
			now: () => now,
			getVisibilityState: () => visibility,
			isOnline: () => true,
			addDocumentListener: (_ev, cb) => { onVisChange = cb; },
			removeDocumentListener: () => { onVisChange = null; },
		});

		target.emit('_pong_');
		visibility = 'hidden';
		onVisChange?.();

		now += 60_000;
		vi.advanceTimersByTime(60_000);
		expect(target.ping).toHaveBeenCalledTimes(1);

		visibility = 'visible';
		onVisChange?.();
		now += RESUME_DISCONNECT_GRACE_MS - 500;
		target.state = 'reconnecting';
		target.emit('_disconnected_');
		vi.advanceTimersByTime(300);
		expect(target.reconnect).toHaveBeenCalledTimes(1);

		detach();
	});
});
