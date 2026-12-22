/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import crypto from 'node:crypto';
import type * as Redis from 'ioredis';
import { Inject, Injectable } from '@nestjs/common';
import { DI } from '@/di-symbols.js';
import { bindThis } from '@/decorators.js';
import { GlobalEventService, type PariDashEventPayload } from '@/core/GlobalEventService.js';
import { isJsonObject, type JsonObject, type JsonValue } from '@/misc/json-value.js';
import { Channel, type MiChannelService } from '../channel.js';

const PARI_DASH_CAR_KEY_RE = /^-?\d{1,10}:[0-3]$/;
const PARI_DASH_CLAIMED_WINDOW_MS = 5 * 60_000;

class PariDashChannel extends Channel {
	public readonly chName = 'pariDash';
	public static shouldShare = false;
	public static requireCredential = false as const;
	private playerId = '';
	private worldSeed = 0;
	private lastStateAt = 0;
	private lastHitAt = 0;
	private lastRamAt = 0;
	private hasBroadcast = false;

	constructor(
		id: string, connection: Channel['connection'],
		private globalEventService: GlobalEventService,
		private redis: Redis.Redis,
	) { super(id, connection); }

	private publish(...args: Parameters<GlobalEventService['publishPariDashStream']>): void {
		void this.globalEventService.publishPariDashStream(...args).catch(error => console.error('Pari Dash broadcast failed', error));
	}

	private getDisplayName(): string {
		if (this.user) {
			const raw = (this.user.name || this.user.username || '').trim();
			if (raw.length > 0) return raw.slice(0, 24);
		}
		return `访客-${this.playerId.slice(0, 4)}`;
	}

	private claimedKey(): string {
		return `pari:dash:claimed:${this.worldSeed}`;
	}

	@bindThis
	public async init(_params: JsonObject) {
		const now = Date.now();
		this.playerId = crypto.randomBytes(6).toString('hex');
		this.worldSeed = Math.floor(now / 86_400_000);

		let claimedPickups: number[] = [];
		try {
			const minTs = now - PARI_DASH_CLAIMED_WINDOW_MS;
			const raw = await this.redis.zrangebyscore(this.claimedKey(), minTs, '+inf');
			claimedPickups = raw.map((v) => Number(v)).filter((n) => Number.isInteger(n));
		} catch (error) {
			console.error('Pari Dash state load failed', error);
			return false;
		}
		this.subscriber.on('pariDashStream', this.onStreamEvent);
		this.send('welcome', {
			playerId: this.playerId,
			serverNow: now,
			worldSeed: this.worldSeed,
			claimedPickups,
		});
		return true;
	}

	@bindThis
	private onStreamEvent(ev: PariDashEventPayload) {
		if (ev.type === 'state' && ev.body.playerId === this.playerId) return;
		if (ev.type === 'leave' && ev.body.playerId === this.playerId) return;
		if (ev.type === 'hit' && ev.body.fromPlayerId === this.playerId) return;
		if (ev.type === 'pickup' && ev.body.playerId === this.playerId) return;
		if (ev.type === 'ram' && ev.body.playerId === this.playerId) return;
		this.send(ev);
	}

	@bindThis
	public onMessage(type: string, body: JsonValue) {
		const now = Date.now();
		if (type === 'state' && isJsonObject(body)) {
			if (now - this.lastStateAt < 35) return;
			const x = typeof body.x === 'number' && Number.isFinite(body.x) ? Math.max(-5, Math.min(5, body.x)) : null;
			const trackPos = typeof body.trackPos === 'number' && Number.isFinite(body.trackPos) ? Math.max(-1e12, Math.min(1e12, body.trackPos)) : null;
			const speed = typeof body.speed === 'number' && Number.isFinite(body.speed) ? Math.max(0, Math.min(240, body.speed)) : null;
			const themeId = typeof body.themeId === 'number' && Number.isInteger(body.themeId) ? Math.max(0, Math.min(15, body.themeId)) : 0;
			const nitro = body.nitro === true;
			const playing = body.playing === true;
			if (x == null || trackPos == null || speed == null) return;
			this.lastStateAt = now;
			this.hasBroadcast = true;
			this.publish('state', {
				playerId: this.playerId,
				name: this.getDisplayName(),
				x,
				trackPos,
				speed,
				themeId,
				nitro,
				playing,
				ts: now,
			});
		} else if (type === 'hit' && isJsonObject(body)) {
			if (now - this.lastHitAt < 180) return;
			const targetPlayerId = typeof body.targetPlayerId === 'string' && body.targetPlayerId.length > 0 && body.targetPlayerId.length <= 32 ? body.targetPlayerId : null;
			const kind = body.kind === 'side' || body.kind === 'nitro' || body.kind === 'rear' ? body.kind : null;
			if (!targetPlayerId || !kind || targetPlayerId === this.playerId) return;
			this.lastHitAt = now;
			this.publish('hit', {
				fromPlayerId: this.playerId,
				fromName: this.getDisplayName(),
				targetPlayerId,
				kind,
			});
		} else if (type === 'pickup' && isJsonObject(body)) {
			const pickupId = typeof body.pickupId === 'number' && Number.isInteger(body.pickupId) && body.pickupId >= -1e9 && body.pickupId <= 1e9 ? body.pickupId : null;
			if (pickupId == null) return;
			const key = this.claimedKey();
			const name = this.getDisplayName();
			void this.redis.zadd(key, 'NX', now, String(pickupId)).then((added) => {
				if (added === 1) {
					void this.redis.zremrangebyscore(key, '-inf', now - PARI_DASH_CLAIMED_WINDOW_MS).catch(error => console.error('Pari Dash cleanup failed', error));
					void this.redis.expire(key, 600).catch(error => console.error('Pari Dash cleanup failed', error));
					this.publish('pickup', {
						pickupId,
						playerId: this.playerId,
						name,
					});
				}
			}).catch(error => console.error('Pari Dash pickup failed', error));
		} else if (type === 'ram' && isJsonObject(body)) {
			if (now - this.lastRamAt < 50) return;
			const carKey = typeof body.carKey === 'string' && PARI_DASH_CAR_KEY_RE.test(body.carKey) ? body.carKey : null;
			const fromX = typeof body.fromX === 'number' && Number.isFinite(body.fromX) ? Math.max(-5, Math.min(5, body.fromX)) : null;
			if (!carKey || fromX == null) return;
			this.lastRamAt = now;
			this.publish('ram', {
				carKey,
				fromX,
				playerId: this.playerId,
			});
		} else if (type === 'ping' && isJsonObject(body)) {
			const ts = typeof body.ts === 'number' && Number.isFinite(body.ts) ? body.ts : null;
			if (ts == null) return;
			this.send('pong', { ts, serverNow: now });
		} else if (type === 'leave') {
			if (this.hasBroadcast) {
				this.hasBroadcast = false;
				this.publish('leave', { playerId: this.playerId });
			}
		}
	}

	@bindThis
	public dispose() {
		this.subscriber.off('pariDashStream', this.onStreamEvent);
		if (this.hasBroadcast && this.playerId) {
			this.hasBroadcast = false;
			this.publish('leave', { playerId: this.playerId });
		}
	}
}

@Injectable()
export class PariDashChannelService implements MiChannelService<false> {
	public readonly shouldShare = false;
	public readonly requireCredential = false;
	public readonly kind = null;

	constructor(private events: GlobalEventService, @Inject(DI.redis) private redis: Redis.Redis) {}

	public create(id: string, connection: Channel['connection']): Channel {
		return new PariDashChannel(id, connection, this.events, this.redis);
	}
}
