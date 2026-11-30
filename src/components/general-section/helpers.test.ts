import { describe, expect, it } from 'vitest';

import { createEmptyCv } from '@/store';

import { fromGeneralFormValues, normalizeLinkedinUrl, toGeneralFormValues } from './helpers';

describe('normalizeLinkedinUrl', () => {
	it('adds https when missing', () => {
		expect(normalizeLinkedinUrl('linkedin.com/in/anna')).toBe('https://linkedin.com/in/anna');
	});
	it('keeps an existing protocol', () => {
		expect(normalizeLinkedinUrl('https://www.linkedin.com/in/anna/')).toBe(
			'https://www.linkedin.com/in/anna/',
		);
	});
	it('keeps empty as empty', () => {
		expect(normalizeLinkedinUrl('')).toBe('');
	});
});

describe('general form values', () => {
	it('maps undefined to empty strings', () => {
		const values = toGeneralFormValues(createEmptyCv().general);
		expect(values.phone).toBe('');
		expect(values.photo).toBe('');
	});

	it('trims, drops empty optionals and normalizes linkedin', () => {
		const values = {
			...toGeneralFormValues(createEmptyCv().general),
			name: '  Hanna ',
			phone: '',
			linkedinUrl: ' linkedin.com/in/anna ',
		};
		const result = fromGeneralFormValues(values);
		expect(result.name).toBe('Hanna');
		expect(result.phone).toBeUndefined();
		expect(result.location).toBeUndefined();
		expect(result.photo).toBeUndefined();
		expect(result.linkedinUrl).toBe('https://linkedin.com/in/anna');
	});
});
