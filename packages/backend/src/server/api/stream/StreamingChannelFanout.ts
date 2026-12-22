/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import type { EventEmitter } from 'events';

export class StreamingChannelFanout {
	readonly #subscribersByChannel = new Map<string, Set<EventEmitter>>();

	public attach(ev: EventEmitter): () => void {
		const subscribedChannels = new Set<string>();

		const unsubscribe = (channel: string) => {
			subscribedChannels.delete(channel);
			const subscribers = this.#subscribersByChannel.get(channel);
			if (subscribers?.delete(ev) && subscribers.size === 0) {
				this.#subscribersByChannel.delete(channel);
			}
		};

		const onNewListener = (channel: string | symbol) => {
			if (typeof channel !== 'string' || channel === 'newListener' || channel === 'removeListener') return;

			let subscribers = this.#subscribersByChannel.get(channel);
			if (subscribers == null) {
				subscribers = new Set();
				this.#subscribersByChannel.set(channel, subscribers);
			}
			subscribers.add(ev);
			subscribedChannels.add(channel);
		};

		const onRemoveListener = (channel: string | symbol) => {
			if (typeof channel !== 'string' || !subscribedChannels.has(channel)) return;
			if (ev.listenerCount(channel) > 0) return;
			unsubscribe(channel);
		};

		ev.on('newListener', onNewListener);
		ev.on('removeListener', onRemoveListener);

		return () => {
			ev.off('newListener', onNewListener);
			ev.off('removeListener', onRemoveListener);
			for (const channel of subscribedChannels) {
				unsubscribe(channel);
			}
		};
	}

	public dispatch(channel: string, message: unknown): void {
		const subscribers = this.#subscribersByChannel.get(channel);
		if (subscribers == null) return;

		for (const subscriber of [...subscribers]) {
			subscriber.emit(channel, message);
		}
	}

	public getSubscriberCount(channel: string): number {
		return this.#subscribersByChannel.get(channel)?.size ?? 0;
	}
}
