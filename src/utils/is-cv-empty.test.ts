import { describe, expect, it } from 'vitest';

import { createEmptyCv } from '@/store';
import { SAMPLE_CV } from '@/test/fixtures/sample-cv';

import { isCvEmpty } from './is-cv-empty';

describe('isCvEmpty', () => {
	it('is true for an empty CV', () => {
		expect(isCvEmpty(createEmptyCv())).toBe(true);
	});

	it('is false for the sample CV', () => {
		expect(isCvEmpty(SAMPLE_CV)).toBe(false);
	});

	it('ignores whitespace-only fields', () => {
		const cv = createEmptyCv();
		cv.general.phone = '  ';
		expect(isCvEmpty(cv)).toBe(true);
	});

	it('is false with one education item', () => {
		const cv = createEmptyCv();
		cv.education = [{ id: '1', school: 'S', speciality: 'X', start: '2010-09' }];
		expect(isCvEmpty(cv)).toBe(false);
	});
});
