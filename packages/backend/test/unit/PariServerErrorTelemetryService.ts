/*
 * SPDX-FileCopyrightText: syuilo and misskey-project
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { describe, expect, test } from '@jest/globals';
import { buildServerErrorFingerprint, normalizeErrorTemplate, redactSensitiveText, extractCompactStack } from '@/core/telemetry/ServerErrorTelemetryService.js';

describe('ServerErrorTelemetryService helpers', () => {
	test('redactSensitiveText strips tokens, Basic auth, multi-segment cookies, URI userinfo, query strings, and host paths', () => {
		const raw = [
			'Auth failed Bearer eyJhbGciOiJIUzI1NiJ9.secret.sig',
			'Authorization: Basic dXNlcjpwYXNz',
			'Cookie: sid=secret1; token_b=secret2',
			'{"cookie":"sid=jsoncookie1; auth=jsoncookie2","credential":"cred_val_99","authorization":"Bearer jsonauth"}',
			'db=postgres://user:pgsecret@db.internal:5432/misskey',
			'cache=redis://:redissecret@127.0.0.1:6379',
			'token="abc123456"',
			'password=my-pass',
			'url=https://u:p@pari.cafe/api/notes?i=supersecret&limit=10',
			'at /Users/tester/workspace/misskey/packages/backend/src/server/ApiServerService.ts:42:5',
		].join(' ');
		const redacted = redactSensitiveText(raw, 800);
		expect(redacted).toContain('Bearer <redacted>');
		expect(redacted).toContain('Authorization=<redacted>');
		expect(redacted).toContain('Cookie=<redacted>');
		expect(redacted).toContain('postgres://<redacted>@db.internal:5432/misskey');
		expect(redacted).toContain('redis://<redacted>@127.0.0.1:6379');
		expect(redacted).toContain('token=<redacted>');
		expect(redacted).toContain('password=<redacted>');
		expect(redacted).toContain('https://<redacted>@pari.cafe/api/notes?<redacted>');
		expect(redacted).toContain('packages/backend/src/server/ApiServerService.ts:42:5');
		expect(redacted).not.toContain('eyJhbGciOiJIUzI1NiJ9');
		expect(redacted).not.toContain('dXNlcjpwYXNz');
		expect(redacted).not.toContain('secret1');
		expect(redacted).not.toContain('secret2');
		expect(redacted).not.toContain('jsoncookie1');
		expect(redacted).not.toContain('jsoncookie2');
		expect(redacted).not.toContain('cred_val_99');
		expect(redacted).not.toContain('jsonauth');
		expect(redacted).not.toContain('pgsecret');
		expect(redacted).not.toContain('redissecret');
		expect(redacted).not.toContain('abc123456');
		expect(redacted).not.toContain('my-pass');
		expect(redacted).not.toContain('supersecret');
		expect(redacted).not.toContain('/Users/tester');

		// Truncated unclosed quotes must still be redacted instead of leaking plaintext
		const truncatedPwd = redactSensitiveText('Error near password="UNFINISHED SECRET VALUE');
		expect(truncatedPwd).not.toContain('UNFINISHED');
		expect(truncatedPwd).not.toContain('SECRET');
		const truncatedMisskeyToken = redactSensitiveText('Payload {"i":"UNFINISHED_TOKEN_VALUE');
		expect(truncatedMisskeyToken).not.toContain('UNFINISHED_TOKEN_VALUE');
	});

	test('normalizeErrorTemplate and buildServerErrorFingerprint group dynamic IDs into one fingerprint', () => {
		const fp1 = buildServerErrorFingerprint({
			loggerName: 'deliver',
			errorType: 'FetchError',
			message: 'Failed to deliver to https://remote-a.example/inbox for user 9x8a7b6c5d from 10.0.0.12:443 req 550e8400-e29b-41d4-a716-446655440000 retry 3',
			stack: 'FetchError: boom\n    at DeliverService.deliver (/srv/app/packages/backend/src/core/DeliverService.ts:120:10)',
		});
		const fp2 = buildServerErrorFingerprint({
			loggerName: 'deliver',
			errorType: 'FetchError',
			message: 'Failed to deliver to https://remote-b.example/inbox for user 1a2b3c4d5e from 192.168.1.99:8443 req 123e4567-e89b-12d3-a456-426614174000 retry 9',
			stack: 'FetchError: boom\n    at DeliverService.deliver (/srv/app/packages/backend/src/core/DeliverService.ts:125:14)',
		});
		const fpDifferentLogger = buildServerErrorFingerprint({
			loggerName: 'api',
			errorType: 'FetchError',
			message: 'Failed to deliver to https://remote-a.example/inbox for user 9x8a7b6c5d from 10.0.0.12:443 req 550e8400-e29b-41d4-a716-446655440000 retry 3',
			stack: 'FetchError: boom\n    at DeliverService.deliver (/srv/app/packages/backend/src/core/DeliverService.ts:120:10)',
		});

		expect(fp1.fingerprint).toMatch(/^[0-9a-f]{12}$/);
		expect(fp1.fingerprint).toBe(fp2.fingerprint);
		expect(fp1.template).toBe(fp2.template);
		expect(normalizeErrorTemplate('id 9x8a7b6c5d and 42')).toBe('id <id> and <num>');
		expect(fpDifferentLogger.fingerprint).not.toBe(fp1.fingerprint);

		const inbox1 = buildServerErrorFingerprint({
			loggerName: 'queue.inbox',
			errorType: 'LogError',
			message: 'failed(UnrecoverableError: skip: http-signature verification failed and no LD-Signature. keyId=https://relay.nya.one/actor#main-key) id=95152162 attempts=0/8 age=3ms to=undefined',
		});
		const inbox2 = buildServerErrorFingerprint({
			loggerName: 'queue.inbox',
			errorType: 'LogError',
			message: 'failed(UnrecoverableError: skip: http-signature verification failed and no LD-Signature. keyId=https://relay.acg.mn/actor#main-key) id=95152221 attempts=0/8 age=46ms to=undefined',
		});
		expect(inbox1.fingerprint).toBe(inbox2.fingerprint);
		expect(inbox1.template).toContain('keyId=<url>)');
		expect(inbox1.template).toContain('age=<num>');
	});

	test('extractCompactStack prefers app frame over node_modules and caps at 5 frames', () => {
		const rawStack = [
			'TypeError: Cannot read properties of undefined',
			'    at Object.query (/app/node_modules/typeorm/driver.js:10:5)',
			'    at processTicksAndRejections (node:internal/process/task_queues:95:5)',
			'    at frame3 (/app/node_modules/pkg/a.js:1:1)',
			'    at frame4 (/app/node_modules/pkg/b.js:2:2)',
			'    at frame5 (/app/node_modules/pkg/c.js:3:3)',
			'    at NoteCreateService.create (/srv/misskey/packages/backend/src/core/NoteCreateService.ts:88:12)',
			'    at frame7 (/app/node_modules/pkg/d.js:4:4)',
		].join('\n');

		const { topFrame, compact } = extractCompactStack(rawStack);
		expect(topFrame).toContain('NoteCreateService.create');
		expect(topFrame).toContain('packages/backend/src/core/NoteCreateService.ts');
		const lines = compact.split('\n');
		expect(lines).toHaveLength(5);
		expect(lines[4]).toContain('NoteCreateService.create');
	});
});
