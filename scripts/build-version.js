/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { execFileSync } from 'node:child_process';

/** @param {string} version */
export function getBuildVersion(version) {
	const envRev = process.env.GIT_REV?.trim();
	if (envRev) {
		return `${version}-${envRev.slice(0, 10)}`;
	}
	try {
		const commitId = execFileSync('git', ['rev-parse', '--short=10', 'HEAD'], {
			cwd: import.meta.dirname,
			encoding: 'utf-8',
		}).trim();
		return `${version}-${commitId}`;
	} catch (error) {
		console.warn('Git revision unavailable, using the package version', error);
		return version;
	}
}
