import { describe, expect, it } from 'vitest';

import { isEndOnOrAfterStart } from './is-end-on-or-after-start';

describe('isEndOnOrAfterStart', () => {
	it('accepts equal dates', () => {
		expect(isEndOnOrAfterStart('2020-04', '2020-04')).toBe(true);
	});

	it('rejects an end before the start', () => {
		expect(isEndOnOrAfterStart('2021-05', '2021-01')).toBe(false);
	});

	it('accepts when either side is empty', () => {
		expect(isEndOnOrAfterStart('', '2021-01')).toBe(true);
		expect(isEndOnOrAfterStart('2021-05', undefined)).toBe(true);
	});
});
