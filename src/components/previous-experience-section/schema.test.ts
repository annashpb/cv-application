import { describe, expect, it } from 'vitest';
import { ValidationError } from 'yup';

import { createEmptyPreviousJob, type PreviousJobFormValues } from './helpers';
import { previousExperienceSchema } from './schema';

const form = (job: Partial<PreviousJobFormValues>) => ({
	jobs: [{ ...createEmptyPreviousJob(), ...job }],
});

describe('previousExperienceSchema', () => {
	it('requires all four fields', async () => {
		const error = await previousExperienceSchema
			.validate(form({}), { abortEarly: false })
			.catch((e: unknown) => e as ValidationError);
		expect((error as ValidationError).errors).toEqual(
			expect.arrayContaining([
				'Company is required',
				'Job title is required',
				'Start date is required',
				'End date is required',
			]),
		);
	});

	it('end before start is invalid', async () => {
		const error = await previousExperienceSchema
			.validate(form({ company: 'A', title: 'B', start: '2021-05', end: '2021-01' }))
			.catch((e: unknown) => e as ValidationError);
		expect((error as ValidationError).message).toBe("End date can't be before the start date");
	});

	it('same month is valid', async () => {
		expect(
			await previousExperienceSchema.isValid(
				form({ company: 'A', title: 'B', start: '2020-04', end: '2020-04' }),
			),
		).toBe(true);
	});
});
