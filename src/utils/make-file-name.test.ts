import { describe, expect, it } from 'vitest';

import { makeFileName } from './make-file-name';

describe('makeFileName', () => {
	it('joins words with underscores', () => {
		expect(makeFileName('Hanna Shliakhova', 'pdf')).toBe('CV_Hanna_Shliakhova.pdf');
	});

	it('trims, collapses whitespace and keeps Cyrillic', () => {
		expect(makeFileName('  Ганна   Шляхова ', 'docx')).toBe('CV_Ганна_Шляхова.docx');
	});

	it('removes forbidden characters', () => {
		expect(makeFileName('A/B: "C"', 'json')).toBe('CV_AB_C.json');
	});

	it('falls back to CV when nothing is left', () => {
		expect(makeFileName('   ', 'pdf')).toBe('CV.pdf');
	});
});
