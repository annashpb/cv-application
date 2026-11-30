import { describe, expect, it } from 'vitest';
import { ValidationError } from 'yup';

import { createEmptyEducation, type EducationItemFormValues } from './helpers';
import { educationSchema } from './schema';

const form = (overrides: Partial<EducationItemFormValues> = {}) => ({
	items: [
		{ ...createEmptyEducation(), school: 'KPI', speciality: 'CS', start: '2010-09', ...overrides },
	],
});

describe('educationSchema', () => {
	it('end is optional', async () => {
		expect(await educationSchema.isValid(form())).toBe(true);
	});

	it('end before start is invalid', async () => {
		await expect(educationSchema.validate(form({ end: '2010-01' }))).rejects.toThrow(
			"End date can't be before the start date",
		);
	});

	it('requires school, speciality and start', async () => {
		const error = await educationSchema
			.validate(form({ school: '', speciality: '', start: '' }), { abortEarly: false })
			.catch((e: ValidationError) => e);
		const messages = (error as ValidationError).errors;
		expect(messages).toContain('School or university is required');
		expect(messages).toContain('Speciality is required');
		expect(messages).toContain('Start date is required');
	});
});
