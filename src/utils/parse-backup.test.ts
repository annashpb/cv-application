import { describe, expect, it, vi } from 'vitest';

import { migrate, STORE_VERSION } from '@/store';
import { SAMPLE_CV } from '@/test/fixtures/sample-cv';
import type { Appearance, PersistedState } from '@/types';

import { createBackup } from './create-backup';
import { parseBackup } from './parse-backup';

vi.mock('@/store', async (importOriginal) => {
	const actual = await importOriginal<typeof import('@/store')>();
	return { ...actual, migrate: vi.fn(actual.migrate) };
});

const appearance: Appearance = {
	template: 'classic',
	paletteId: 'claret',
	photoShape: 'square',
	photoPosition: 'left',
	yearsOnly: { previousExperience: true, education: true },
};
const state: PersistedState = { cv: SAMPLE_CV, appearance };

// Loosely typed JSON so tests can mutate nested fields freely.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Json = Record<string, any>;

function backupJson(mutate?: (backup: Json) => void): string {
	const backup = JSON.parse(JSON.stringify(createBackup(state))) as Json;
	mutate?.(backup);
	return JSON.stringify(backup);
}

describe('parseBackup', () => {
	it('round-trips a created backup', () => {
		expect(parseBackup(JSON.stringify(createBackup(state)))).toEqual({ ok: true, state });
	});

	it('rejects invalid JSON', () => {
		expect(parseBackup('{')).toEqual({ ok: false, error: 'invalid-json' });
	});

	it('rejects non-backups', () => {
		expect(parseBackup('[]')).toEqual({ ok: false, error: 'not-a-backup' });
		expect(parseBackup('null')).toEqual({ ok: false, error: 'not-a-backup' });
		expect(parseBackup(backupJson((b) => (b.app = 'other')))).toEqual({
			ok: false,
			error: 'not-a-backup',
		});
	});

	it.each([0, '1', 1.5])('rejects version %j as unknown', (version) => {
		expect(parseBackup(backupJson((b) => (b.version = version)))).toEqual({
			ok: false,
			error: 'unknown-version',
		});
	});

	it('rejects a newer version', () => {
		expect(parseBackup(backupJson((b) => (b.version = STORE_VERSION + 1)))).toEqual({
			ok: false,
			error: 'newer-version',
		});
	});

	const invalid: [string, (b: Json) => void][] = [
		['missing email', (b) => delete b.cv.general.email],
		['unknown template', (b) => (b.appearance.template = 'retro')],
		['unknown palette', (b) => (b.appearance.paletteId = 'neon')],
		['bad month', (b) => (b.cv.education[0].start = '2020-13')],
		['javascript photo', (b) => (b.cv.general.photo = 'javascript:alert(1)')],
		['svg photo', (b) => (b.cv.general.photo = 'data:image/svg+xml;base64,AAA')],
		['missing cv', (b) => delete b.cv],
		['bad language level', (b) => (b.cv.indicators.languages[0].level = 'Z9')],
	];
	it.each(invalid)('rejects invalid data: %s', (_name, mutate) => {
		expect(parseBackup(backupJson(mutate))).toEqual({ ok: false, error: 'invalid-data' });
	});

	it('accepts a valid data-URL photo', () => {
		const photo = 'data:image/jpeg;base64,/9j/AAA=';
		const result = parseBackup(backupJson((b) => (b.cv.general.photo = photo)));
		expect(result.ok && result.state.cv.general.photo).toBe(photo);
	});

	it('strips unknown keys at every level', () => {
		const result = parseBackup(
			backupJson((b) => {
				b.cv.general.hacked = 1;
				b.cv.experience[0].positions[0].hacked = 1;
				b.appearance.yearsOnly.hacked = 1;
			}),
		);
		expect(result).toEqual({ ok: true, state });
		expect(result.ok && 'hacked' in result.state.cv.general).toBe(false);
		expect(result.ok && result.state.cv.experience[0]?.positions[0]).not.toHaveProperty('hacked');
		expect(result.ok && result.state.appearance.yearsOnly).not.toHaveProperty('hacked');
	});

	it('keeps absent optional keys absent', () => {
		const result = parseBackup(backupJson((b) => delete b.cv.general.phone));
		expect(result.ok && 'phone' in result.state.cv.general).toBe(false);
	});

	it('logs and reports invalid-data when migration throws', () => {
		const error = new Error('migration bug');
		vi.mocked(migrate).mockImplementationOnce(() => {
			throw error;
		});
		const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
		expect(parseBackup(backupJson())).toEqual({ ok: false, error: 'invalid-data' });
		expect(spy).toHaveBeenCalledWith('Backup migration failed', error);
		spy.mockRestore();
	});
});
