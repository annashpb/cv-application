import { describe, expect, it } from 'vitest';

import { LONG_WORD_THRESHOLD, splitLongWord } from './split-long-word';

const URL = 'https://example.com/a/very/long/path/that/should/not/overflow/the/column/at/all';

describe('splitLongWord', () => {
	it('returns short words untouched', () => {
		expect(splitLongWord('hyphenation')).toEqual(['hyphenation']);
		expect(splitLongWord('x'.repeat(LONG_WORD_THRESHOLD))).toEqual([
			'x'.repeat(LONG_WORD_THRESHOLD),
		]);
	});

	it('leaves a short Cyrillic word untouched', () => {
		expect(splitLongWord('программирование')).toEqual(['программирование']);
	});

	it('splits a long URL after punctuation', () => {
		const parts = splitLongWord(URL);
		expect(parts.length).toBeGreaterThan(5);
		expect(parts.slice(0, 3)).toEqual(['https://', 'example.', 'com/']);
		expect(parts.join('')).toBe(URL);
		for (const part of parts) expect(part.length).toBeLessThanOrEqual(LONG_WORD_THRESHOLD);
	});

	it('splits a long token without punctuation into chunks', () => {
		const token = 'a'.repeat(50);
		const parts = splitLongWord(token);
		expect(parts.length).toBeGreaterThan(1);
		expect(parts.join('')).toBe(token);
		for (const part of parts) expect(part.length).toBeLessThanOrEqual(LONG_WORD_THRESHOLD);
	});

	it('chunks a long segment between punctuation marks', () => {
		const word = `a.${'b'.repeat(40)}.c`;
		const parts = splitLongWord(word);
		expect(parts.join('')).toBe(word);
		for (const part of parts) expect(part.length).toBeLessThanOrEqual(LONG_WORD_THRESHOLD);
	});

	it('keeps a long Cyrillic word intact when joined', () => {
		const word = 'достопримечательностей'.repeat(2);
		expect(splitLongWord(word).join('')).toBe(word);
	});
});
