import { describe, expect, it } from 'vitest';
import { ValidationError } from 'yup';

import {
	type CompanyFormValues,
	createEmptyCompany,
	createEmptyPosition,
	type PositionFormValues,
} from './helpers';
import { experienceSchema } from './schema';

const pos = (id: string, start: string, end = ''): PositionFormValues => ({
	...createEmptyPosition(),
	id,
	title: 'Dev',
	start: start as PositionFormValues['start'],
	end: end as PositionFormValues['end'],
});
const co = (...positions: PositionFormValues[]): CompanyFormValues => ({
	...createEmptyCompany(),
	name: 'Acme',
	positions,
});
const form = (...companies: CompanyFormValues[]) => ({ companies });

describe('experienceSchema', () => {
	it('newest position may have no end date', async () => {
		expect(
			await experienceSchema.isValid(form(co(pos('a', '2020-04', '2020-11'), pos('b', '2025-12')))),
		).toBe(true);
	});

	it('older position without end date is invalid', async () => {
		await expect(
			experienceSchema.validate(form(co(pos('a', '2020-04'), pos('b', '2025-12')))),
		).rejects.toThrow('End date is required');
	});

	it('deleting the current job moves the rule to the next newest', async () => {
		expect(await experienceSchema.isValid(form(co(pos('a', '2020-04'))))).toBe(true);
	});

	it('applies the newest rule across companies', async () => {
		const values = form(co(pos('a', '2020-04')), co(pos('b', '2025-12')));
		expect(await experienceSchema.isValid(values)).toBe(false);
	});

	it('end before start is invalid', async () => {
		await expect(
			experienceSchema.validate(form(co(pos('a', '2021-05', '2021-01')))),
		).rejects.toThrow("End date can't be before the start date");
	});

	it('company needs a position', async () => {
		await expect(experienceSchema.validate(form(co()))).rejects.toThrow(
			'Add at least one position',
		);
	});

	it('requires company name, job title and start date', async () => {
		const values = form({ ...co({ ...pos('a', ''), title: '' }), name: '' });
		const error = await experienceSchema
			.validate(values, { abortEarly: false })
			.catch((e: ValidationError) => e);
		expect(error).toBeInstanceOf(ValidationError);
		const messages = (error as ValidationError).errors;
		expect(messages).toContain('Company name is required');
		expect(messages).toContain('Job title is required');
		expect(messages).toContain('Start date is required');
	});

	it('reports the end error at the full field path', async () => {
		const values = form(co(pos('a', '2020-04'), pos('b', '2025-12')));
		const error = await experienceSchema
			.validate(values, { abortEarly: false })
			.catch((e: ValidationError) => e);
		const paths = (error as ValidationError).inner.map((e) => e.path);
		expect(paths).toEqual(['companies[0].positions[0].end']);
	});
});
