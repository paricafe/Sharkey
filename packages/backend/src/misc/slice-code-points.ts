/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

export function sliceCodePoints(value: string, maxCodePoints: number): string {
	const codePoints = [...value];
	return codePoints.length <= maxCodePoints ? value : codePoints.slice(0, maxCodePoints).join('');
}
