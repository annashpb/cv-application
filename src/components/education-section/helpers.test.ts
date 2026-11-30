import { describe, expect, it } from 'vitest';

import { createEmptyEducation, fromEducationFormValues, toEducationFormValues } from './helpers';

describe('education helpers', () => {
	it('trims text and turns an empty end into undefined', () => {
		const [item] = fromEducationFormValues({
			items: [{ ...createEmptyEducation(), school: ' KPI ', speciality: 'CS', start: '2010-09' }],
		});
		expect(item).toMatchObject({
			school: 'KPI',
			speciality: 'CS',
			start: '2010-09',
			end: undefined,
		});
	});

	it('round-trips through form values', () => {
		const education = [
			{ id: 'e1', school: 'KPI', speciality: 'CS', start: '2010-09', end: '2015-06' },
		] as const;
		expect(fromEducationFormValues(toEducationFormValues([...education]))).toEqual(education);
	});
});
