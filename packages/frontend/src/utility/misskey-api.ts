/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import type * as Misskey from 'misskey-js';
import { ref } from 'vue';
import { apiUrl } from '@@/js/config.js';
import { PARI_CLIENT_HEADER, resolvePariClientHeader } from '@@/js/client-telemetry.js';
import { recordApiResponseParseFailure } from '@@/js/telemetry/index.js';
import {
	fetchWithRetry,
	InFlightRequestDeduplicator,
	isBackgroundMisskeyEndpoint,
	isIdempotentMisskeyReadEndpoint,
	isNetworkTimeoutError,
	normalizeMisskeyErrorPayload,
	parseJsonResponseSafe,
	resolveMisskeyApiTimeoutMs,
} from '@@/js/network.js';
import { $i } from '@/i.js';

export const pendingApiRequestsCount = ref(0);

const readDeduplicator = new InFlightRequestDeduplicator();

export type MisskeyApiRequestOptions = {
	priority?: 'high' | 'low' | 'auto';
	silent?: boolean;
	idempotencyKey?: string;
	timeoutMs?: number;
	keepalive?: boolean;
};

export type Endpoint = keyof Misskey.Endpoints;

export type Request<E extends Endpoint> = Misskey.Endpoints[E]['req'];

export type AnyRequest<E extends Endpoint | (string & unknown)> =
	(E extends Endpoint ? Request<E> : never) | object;

export type Response<E extends Endpoint | (string & unknown), P extends AnyRequest<E>> =
	E extends Endpoint
	? P extends Request<E> ? Misskey.api.SwitchCaseResponseType<E, P> : never
	: object;

// Implements Misskey.api.ApiClient.request
export function misskeyApi<
	ResT = void,
	E extends Endpoint | NonNullable<string> = Endpoint,
	P extends AnyRequest<E> = E extends Endpoint ? Request<E> : never,
	_ResT = ResT extends void ? Response<E, P> : ResT,
>(
	endpoint: E,
	data: P & { i?: string | null; } = {} as P & {},
	token?: string | null | undefined,
	signal?: AbortSignal,
	options?: MisskeyApiRequestOptions,
): Promise<_ResT> {
	if (endpoint.includes('://')) throw new Error('invalid endpoint');

	const payload: Record<string, unknown> = { ...(data as Record<string, unknown>) };
	const auth = token !== undefined ? token : data.i !== undefined ? data.i : $i?.token;
	delete payload.i;

	const bodyText = JSON.stringify(payload);
	const isReadOnly = isIdempotentMisskeyReadEndpoint(endpoint);
	const isBackground = options?.priority === 'low' || isBackgroundMisskeyEndpoint(endpoint);
	const trackPending = options?.silent !== true && !isBackground;

	const execute = async (): Promise<_ResT> => {
		if (trackPending) pendingApiRequestsCount.value++;
		try {
			const res = await fetchWithRetry(
				`${apiUrl}/${endpoint}`,
				{
					method: 'POST',
					body: bodyText,
					credentials: 'omit',
					cache: 'no-cache',
					headers: {
						'Content-Type': 'application/json',
						...(auth ? { Authorization: `Bearer ${auth}`, [PARI_CLIENT_HEADER]: resolvePariClientHeader('classic') } : {}),
						...(options?.idempotencyKey ? { 'Idempotency-Key': options.idempotencyKey } : {}),
					},
					signal,
					...(options?.keepalive ? { keepalive: true } : {}),
					...(isBackground ? { priority: 'low' } : options?.priority ? { priority: options.priority } : {}),
				},
				{
					timeoutMs: options?.timeoutMs ?? resolveMisskeyApiTimeoutMs(endpoint),
					retryable: isReadOnly || (!!options?.idempotencyKey && [
						'notes/create', 'notes/reactions/create', 'notes/reactions/delete',
						'chat/messages/create-to-user', 'chat/messages/create-to-room',
					].includes(endpoint)),
					fetchImpl: (input, init) => window.fetch(input, init),
				},
			);

			let parsed;
			try {
				parsed = await parseJsonResponseSafe(res);
			} catch (err) {
				if (!signal?.aborted) {
					recordApiResponseParseFailure(endpoint, res.status, isNetworkTimeoutError(err) ? 'timeout' : 'network');
				}
				throw err;
			}
			if (res.status === 204) {
				return undefined as _ResT;
			}
			if (res.status === 200 && parsed.kind === 'json') {
				return parsed.data as _ResT;
			}
			if (parsed.kind === 'invalid-json') {
				recordApiResponseParseFailure(endpoint, res.status, 'invalid_json');
			}
			throw normalizeMisskeyErrorPayload(res.status, parsed);
		} finally {
			if (trackPending) pendingApiRequestsCount.value--;
		}
	};

	if (isReadOnly && signal == null) {
		return readDeduplicator.run(`POST:${endpoint}:${auth ?? ''}:${bodyText}`, execute);
	}
	return execute();
}

export function misskeyApiGet<
	ResT = void,
	E extends keyof Misskey.Endpoints = keyof Misskey.Endpoints,
	P extends Misskey.Endpoints[E]['req'] = Misskey.Endpoints[E]['req'],
	_ResT = ResT extends void ? Misskey.api.SwitchCaseResponseType<E, P> : ResT,
>(
	endpoint: E,
	data: P & { i?: string | null; } = {} as P & {},
	token?: string | null | undefined,
	signal?: AbortSignal,
	options?: MisskeyApiRequestOptions,
): Promise<_ResT> {
	if (endpoint.includes('://')) throw new Error('invalid endpoint');

	const auth = token !== undefined ? token : data.i !== undefined ? data.i : $i?.token;
	const query = new URLSearchParams(data as any);
	query.delete('i');
	const queryStr = query.toString();
	const url = queryStr ? `${apiUrl}/${endpoint}?${queryStr}` : `${apiUrl}/${endpoint}`;
	const isBackground = options?.priority === 'low' || isBackgroundMisskeyEndpoint(endpoint);
	const trackPending = options?.silent !== true && !isBackground;

	const execute = async (): Promise<_ResT> => {
		if (trackPending) pendingApiRequestsCount.value++;
		try {
			const res = await fetchWithRetry(
				url,
				{
					method: 'GET',
					credentials: 'omit',
					cache: 'default',
					signal,
					headers: auth ? { Authorization: `Bearer ${auth}` } : undefined,
					...(isBackground ? { priority: 'low' } : options?.priority ? { priority: options.priority } : {}),
				},
				{
					timeoutMs: resolveMisskeyApiTimeoutMs(endpoint),
					retryable: true,
					fetchImpl: (input, init) => window.fetch(input, init),
				},
			);

			let parsed;
			try {
				parsed = await parseJsonResponseSafe(res);
			} catch (err) {
				recordApiResponseParseFailure(endpoint, res.status, isNetworkTimeoutError(err) ? 'timeout' : 'network');
				throw err;
			}
			if (res.status === 204) {
				return undefined as _ResT;
			}
			if (res.status === 200 && parsed.kind === 'json') {
				return parsed.data as _ResT;
			}
			if (parsed.kind === 'invalid-json') {
				recordApiResponseParseFailure(endpoint, res.status, 'invalid_json');
			}
			throw normalizeMisskeyErrorPayload(res.status, parsed);
		} finally {
			if (trackPending) pendingApiRequestsCount.value--;
		}
	};

	return signal ? execute() : readDeduplicator.run(`GET:${url}:${auth ?? ''}`, execute);
}

export type ConditionalGetResult<T> =
	| { notModified: true; etag: string | null }
	| { notModified: false; data: T; etag: string | null };

export function misskeyApiGetConditional<
	ResT = void,
	E extends keyof Misskey.Endpoints = keyof Misskey.Endpoints,
	P extends Misskey.Endpoints[E]['req'] = Misskey.Endpoints[E]['req'],
	_ResT = ResT extends void ? Misskey.api.SwitchCaseResponseType<E, P> : ResT,
>(
	endpoint: E,
	data: P = {} as any,
	etag: string | null | undefined = null,
	options?: MisskeyApiRequestOptions,
): Promise<ConditionalGetResult<_ResT>> {
	if (endpoint.includes('://')) throw new Error('invalid endpoint');

	const query = new URLSearchParams(data as any);
	query.delete('i');
	const queryStr = query.toString();
	const url = queryStr ? `${apiUrl}/${endpoint}?${queryStr}` : `${apiUrl}/${endpoint}`;
	const isBackground = options?.priority === 'low' || isBackgroundMisskeyEndpoint(endpoint);
	const trackPending = options?.silent !== true && !isBackground;
	const cleanEtag = typeof etag === 'string' && etag.trim().length > 0 ? etag.trim() : null;

	const execute = async (): Promise<ConditionalGetResult<_ResT>> => {
		if (trackPending) pendingApiRequestsCount.value++;
		try {
			const res = await fetchWithRetry(
				url,
				{
					method: 'GET',
					credentials: 'omit',
					cache: cleanEtag ? 'no-cache' : 'default',
					...(cleanEtag ? { headers: { 'If-None-Match': cleanEtag } } : {}),
					...(isBackground ? { priority: 'low' } : options?.priority ? { priority: options.priority } : {}),
				},
				{
					timeoutMs: options?.timeoutMs ?? resolveMisskeyApiTimeoutMs(endpoint),
					retryable: true,
					fetchImpl: (input, init) => window.fetch(input, init),
				},
			);

			const nextEtag = res.headers.get('etag') ?? cleanEtag;
			if (res.status === 304) {
				return { notModified: true, etag: nextEtag };
			}

			let parsed;
			try {
				parsed = await parseJsonResponseSafe(res);
			} catch (err) {
				recordApiResponseParseFailure(endpoint, res.status, isNetworkTimeoutError(err) ? 'timeout' : 'network');
				throw err;
			}
			if (res.status === 200 && parsed.kind === 'json') {
				return { notModified: false, data: parsed.data as _ResT, etag: nextEtag };
			}
			if (parsed.kind === 'invalid-json') {
				recordApiResponseParseFailure(endpoint, res.status, 'invalid_json');
			}
			throw normalizeMisskeyErrorPayload(res.status, parsed);
		} finally {
			if (trackPending) pendingApiRequestsCount.value--;
		}
	};

	return readDeduplicator.run(`GET_COND:${url}:${cleanEtag ?? ''}`, execute);
}

export function printError(error: unknown): string {
	if (error != null && typeof(error) === 'object') {
		if ('info' in error && typeof (error.info) === 'object' && error.info) {
			if ('e' in error.info && typeof (error.info.e) === 'object' && error.info.e) {
				if ('message' in error.info.e && typeof (error.info.e.message) === 'string') return error.info.e.message;
				if ('code' in error.info.e && typeof (error.info.e.code) === 'string') return error.info.e.code;
				if ('id' in error.info.e && typeof (error.info.e.id) === 'string') return error.info.e.id;
			}
		}

		if ('message' in error && typeof (error.message) === 'string') return error.message;
		if ('code' in error && typeof (error.code) === 'string') return error.code;
		if ('id' in error && typeof (error.id) === 'string') return error.id;
	}

	return String(error);
}
