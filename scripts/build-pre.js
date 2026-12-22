/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import * as fs from 'node:fs';
import { getBuildVersion } from './build-version.js';

const packageJsonPath = import.meta.dirname + '/../package.json';

function build() {
	const { version } = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
	const gitVersion = getBuildVersion(version);

	fs.mkdirSync(import.meta.dirname + '/../built', { recursive: true });
	fs.writeFileSync(import.meta.dirname + '/../built/meta.json', JSON.stringify({ version, gitVersion }), 'utf-8');
}

if (!process.argv.includes('--fast')) {
	build();
}

if (process.argv.includes('--watch')) {
	fs.watch(packageJsonPath, (event, filename) => {
		console.log(`update ${filename} ...`);
		build();
	});
}
