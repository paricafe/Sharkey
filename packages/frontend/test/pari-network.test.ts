/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

/// <reference lib="es2024.promise" />

import { afterEach, describe, expect, test, vi } from 'vitest';
import {
	fetchWithRetry,
	isNetworkTimeoutError,
	parseJsonResponseSafe,
	retryDynamicImport,
} from '@@/js/network.js';
import { Cache } from '@/utility/cache.js';
import { misskeyApi, misskeyApiGet, pendingApiRequestsCount } from '@/utility/misskey-api.js';
vi.mock('@@/js/config.js', () => ({ apiUrl: 'http://localhost/api' }));
vi.mock('@/i.js', () => ({ $i: null }));

describe('Classic weak-network and unstable-proxy resilience', () => {
	test('resumes a read after reconnect without replaying an unkeyed write', async () => {
		let online = false;
		vi.spyOn(window.navigator, 'onLine', 'get').mockImplementation(() => online);
		const fetchSpy = vi.spyOn(window, 'fetch').mockImplementation(async () => {
			if (!online) throw new TypeError('offline');
			return Response.json([]);
		});
		await expect(misskeyApi('notes/create', { text: 'test' })).rejects.toThrow('offline');
		const pending = misskeyApi('notes/timeline');
		await new Promise(resolve => setTimeout(resolve, 10));
		online = true;
		window.dispatchEvent(new Event('online'));
		await expect(pending).resolves.toEqual([]);
		expect(fetchSpy).toHaveBeenCalledTimes(3);
	});

	test('separates accounts and suppresses credentials in the query and body', async () => {
		const fetchSpy = vi.spyOn(window, 'fetch').mockImplementation(async () => Response.json({}));
		await Promise.all([
			misskeyApi('i', {}, 'a'),
			misskeyApi('i', {}, 'b'),
			misskeyApiGet('emojis', { i: 'private' }),
		]);
		expect(fetchSpy).toHaveBeenCalledTimes(3);
		expect(fetchSpy.mock.calls[0][1]?.body).toBe('{}');
		expect(String(fetchSpy.mock.calls[2][0])).not.toContain('private');
	});

	test('preserves the same key on retry for notes/create', async () => {
		const fetchSpy = vi.spyOn(window, 'fetch')
			.mockResolvedValueOnce(new Response('proxy error', { status: 502 }))
			.mockResolvedValueOnce(Response.json({ createdNote: { id: '1' } }));
		const idempotencyKey = 'submission-idempotency-test';
		await misskeyApi('notes/create', { text: 'test' }, 'token', undefined, { idempotencyKey });
		expect(fetchSpy).toHaveBeenCalledTimes(2);
		for (const [, init] of fetchSpy.mock.calls) {
			expect(new Headers(init?.headers).get('Idempotency-Key')).toBe(idempotencyKey);
		}
	});

	afterEach(() => {
		vi.useRealTimers();
		vi.restoreAllMocks();
	});

	test('retries idempotent read endpoints on transient HTML 502/503 proxy errors and coalesces concurrent identical reads', async () => {
		let timelineCalls = 0;
		const fetchSpy = vi.spyOn(window, 'fetch').mockImplementation(async (input) => {
			const url = String(input);
			if (url.endsWith('/notes/timeline')) {
				timelineCalls += 1;
				if (timelineCalls === 1) {
					return new Response('<html><body>502 Bad Gateway</body></html>', {
						status: 502,
						headers: { 'Content-Type': 'text/html' },
					});
				}
				return new Response(JSON.stringify([{ id: 'note-1' }]), {
					status: 200,
					headers: { 'Content-Type': 'application/json' },
				});
			}
			throw new Error(`Unexpected URL: ${url}`);
		});

		const [resA, resB] = await Promise.all([
			misskeyApi('notes/timeline', { limit: 10 }),
			misskeyApi('notes/timeline', { limit: 10 }),
		]);

		expect(resA).toEqual([{ id: 'note-1' }]);
		expect(resB).toEqual([{ id: 'note-1' }]);
		// Coalesced into 1 logical operation (1 initial 502 + 1 successful retry = 2 total network calls, not 4)
		expect(fetchSpy).toHaveBeenCalledTimes(2);
		expect(pendingApiRequestsCount.value).toBe(0);
	});

	test('never retries non-idempotent mutation endpoints and normalizes HTML 504 gateway errors cleanly', async () => {
		const fetchSpy = vi.spyOn(window, 'fetch').mockResolvedValue(
			new Response('<html><body>504 Gateway Time-out</body></html>', {
				status: 504,
				headers: { 'Content-Type': 'text/html' },
			}),
		);

		let caught: unknown = null;
		try {
			await misskeyApi('notes/create', { text: 'hello world' });
		} catch (err) {
			caught = err;
		}

		expect(fetchSpy).toHaveBeenCalledTimes(1);
		expect(caught).toMatchObject({
			code: 'PROXY_GATEWAY_ERROR',
			httpStatus: 504,
			kind: 'server',
		});
		expect(pendingApiRequestsCount.value).toBe(0);
	});

	test('rejects captive-portal 200 HTML on /api/* instead of poisoning callers with undefined/SyntaxError', async () => {
		vi.spyOn(window, 'fetch').mockResolvedValue(
			new Response('<!DOCTYPE html><html>Captive Portal Login</html>', {
				status: 200,
				headers: { 'Content-Type': 'text/html' },
			}),
		);

		await expect(misskeyApiGet('emojis', {})).rejects.toMatchObject({
			code: 'INVALID_PROXY_RESPONSE',
			httpStatus: 200,
		});
		expect(pendingApiRequestsCount.value).toBe(0);
	});

	test('deprioritizes background endpoints with priority=low without incrementing pendingApiRequestsCount', async () => {
		let seenPriority: string | undefined;
		let pendingDuringFetch = -1;

		vi.spyOn(window, 'fetch').mockImplementation(async (_input, init) => {
			if (init && 'priority' in init && typeof init.priority === 'string') {
				seenPriority = init.priority;
			}
			pendingDuringFetch = pendingApiRequestsCount.value;
			return new Response(null, { status: 204 });
		});

		await misskeyApi('i/claim-achievement', { name: 'notes1' });

		expect(seenPriority).toBe('low');
		expect(pendingDuringFetch).toBe(0);
		expect(pendingApiRequestsCount.value).toBe(0);
	});

	test('aborts hung proxy TCP connections on timeout and retries when retryable', async () => {
		vi.useFakeTimers();
		let calls = 0;
		const hungFetch: typeof fetch = (_input, init) => {
			calls += 1;
			if (calls === 1) {
				const { promise, reject } = Promise.withResolvers<Response>();
				init?.signal?.addEventListener('abort', () => {
					reject(init.signal?.reason ?? new DOMException('Aborted', 'AbortError'));
				}, { once: true });
				return promise;
			}
			return Promise.resolve(new Response('{"ok":true}', { status: 200 }));
		};

		const pending = fetchWithRetry('https://misskey.test/api/meta', { method: 'POST' }, {
			timeoutMs: 3_000,
			retryable: true,
			maxRetries: 1,
			baseDelayMs: 100,
			allowUnderFakeTimers: true,
			fetchImpl: hungFetch,
		});

		await vi.advanceTimersByTimeAsync(3_500);
		const res = await pending;
		expect(res.status).toBe(200);
		expect(calls).toBe(2);

		// Non-retryable hung request rejects with NetworkTimeoutError after timeoutMs
		const hungMutation = fetchWithRetry('https://misskey.test/api/notes/create', { method: 'POST' }, {
			timeoutMs: 2_000,
			retryable: false,
			fetchImpl: (_input, init) => {
				const { promise, reject } = Promise.withResolvers<Response>();
				init?.signal?.addEventListener('abort', () => {
					reject(init.signal?.reason);
				}, { once: true });
				return promise;
			},
		});
		const rejectedAssertion = hungMutation.then(
			() => {
				throw new Error('Expected timeout rejection');
			},
			(err: unknown) => {
				expect(isNetworkTimeoutError(err)).toBe(true);
			},
		);
		await vi.advanceTimersByTimeAsync(2_100);
		await rejectedAssertion;
	});

	test('keeps external abort and timeout active after response headers arrive while reading body', async () => {
		const createSlowBodyResponse = (signal?: AbortSignal | null) => {
			const body = new ReadableStream<Uint8Array>({
				start(controller) {
					const encoder = new TextEncoder();
					controller.enqueue(encoder.encode('{"value":'));
					const finishTimer = setTimeout(() => {
						try {
							controller.enqueue(encoder.encode('1}'));
							controller.close();
						} catch {
						}
					}, 300);
					signal?.addEventListener('abort', () => {
						clearTimeout(finishTimer);
						try {
							controller.error(signal.reason ?? new DOMException('Aborted', 'AbortError'));
						} catch {
						}
					}, { once: true });
				},
			});
			return new Response(body, { status: 200, headers: { 'Content-Type': 'application/json' } });
		};

		const abortController = new AbortController();
		const resAbort = await fetchWithRetry('https://misskey.test/api/notes/show', {
			method: 'POST',
			signal: abortController.signal,
		}, {
			timeoutMs: 5_000,
			fetchImpl: async (_input, init) => createSlowBodyResponse(init?.signal),
		});
		const abortReadPromise = parseJsonResponseSafe(resAbort);
		abortController.abort();
		await expect(abortReadPromise).rejects.toMatchObject({ name: 'AbortError' });

		const resTimeout = await fetchWithRetry('https://misskey.test/api/notes/show', {
			method: 'POST',
		}, {
			timeoutMs: 60,
			fetchImpl: async (_input, init) => createSlowBodyResponse(init?.signal),
		});
		let timeoutErr: unknown;
		try {
			await parseJsonResponseSafe(resTimeout);
		} catch (err) {
			timeoutErr = err;
		}
		expect(isNetworkTimeoutError(timeoutErr)).toBe(true);
	});

	test('Cache.fetch deduplicates concurrent cold-cache requests', async () => {
		let count = 0;
		const cache = new Cache<string[]>(60_000, async () => {
			count += 1;
			await Promise.resolve();
			return ['list-a'];
		});

		const [a, b, c] = await Promise.all([cache.fetch(), cache.fetch(), cache.fetch()]);
		expect(count).toBe(1);
		expect(a).toEqual(['list-a']);
		expect(b).toEqual(['list-a']);
		expect(c).toEqual(['list-a']);
	});

	test('retryDynamicImport recovers from transient chunk drops and fails fast when offline', async () => {
		let attempts = 0;
		const mod = await retryDynamicImport(async () => {
			attempts += 1;
			if (attempts < 3) {
				throw new TypeError('Failed to fetch dynamically imported module');
			}
			return { default: 'loaded-chunk' };
		}, { baseDelayMs: 20 });

		expect(mod.default).toBe('loaded-chunk');
		expect(attempts).toBe(3);

		vi.spyOn(window.navigator, 'onLine', 'get').mockReturnValue(false);
		let offlineAttempts = 0;
		await expect(retryDynamicImport(async () => {
			offlineAttempts += 1;
			throw new TypeError('Failed to fetch dynamically imported module');
		}, { baseDelayMs: 20 })).rejects.toThrow('Failed to fetch dynamically imported module');
		expect(offlineAttempts).toBe(1);
	});

	test('timeline reads, backoff retries, and dynamic imports succeed without Promise.withResolvers', async () => {
		const promiseCtor = Promise as unknown as { withResolvers?: unknown };
		const originalWithResolvers = promiseCtor.withResolvers;
		promiseCtor.withResolvers = undefined;

		try {
			let calls = 0;
			vi.spyOn(window, 'fetch').mockImplementation(async () => {
				calls += 1;
				if (calls === 1) {
					return new Response('502 Bad Gateway', { status: 502, headers: { 'Content-Type': 'text/plain' } });
				}
				return new Response(JSON.stringify([{ id: 'legacy-browser-note' }]), {
					status: 200,
					headers: { 'Content-Type': 'application/json' },
				});
			});

			const notes = await misskeyApi('notes/timeline', { limit: 5 });
			expect(notes).toEqual([{ id: 'legacy-browser-note' }]);
			expect(calls).toBe(2);

			const chunk = await retryDynamicImport(async () => ({ loaded: true }), {
				timeoutMs: 1_000,
				baseDelayMs: 1,
			});
			expect(chunk).toEqual({ loaded: true });
		} finally {
			promiseCtor.withResolvers = originalWithResolvers;
		}
	});
});
