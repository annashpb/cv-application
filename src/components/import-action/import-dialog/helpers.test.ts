import { describe, expect, it } from 'vitest';

import { DEFAULT_APPEARANCE } from '@/store';
import { SAMPLE_CV } from '@/test/fixtures/sample-cv';

import { checkBackupFile, IMPORT_COPY, MAX_IMPORT_BYTES, summarize } from './helpers';

describe('checkBackupFile', () => {
	it('accepts a .JSON name with an empty type', () => {
		expect(checkBackupFile(new File(['{}'], 'CV.JSON'))).toBeNull();
	});

	it('rejects other file types', () => {
		const file = new File(['x'], 'notes.txt', { type: 'text/plain' });
		expect(checkBackupFile(file)).toBe('not-json-file');
	});

	it('rejects files over the limit', () => {
		const file = new File([new Uint8Array(MAX_IMPORT_BYTES + 1)], 'big.json');
		expect(checkBackupFile(file)).toBe('too-large');
	});
});

describe('summarize', () => {
	const company = SAMPLE_CV.experience[0]!;
	const edu = SAMPLE_CV.education[0]!;
	const make = (companies: number, edus: number, name = 'Ann') => ({
		cv: {
			...SAMPLE_CV,
			general: { ...SAMPLE_CV.general, name },
			experience: Array.from({ length: companies }, () => company),
			education: Array.from({ length: edus }, () => edu),
		},
		appearance: DEFAULT_APPEARANCE,
	});

	it('uses plurals', () => {
		expect(summarize(make(3, 2)).counts).toBe('3 companies · 2 education items');
	});

	it('uses singulars', () => {
		expect(summarize(make(1, 1)).counts).toBe('1 company · 1 education item');
	});

	it('falls back for an empty name', () => {
		expect(summarize(make(1, 1, '  ')).name).toBe(IMPORT_COPY.unnamed);
	});
});
