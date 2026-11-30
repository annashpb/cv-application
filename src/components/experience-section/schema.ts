import { array, object, type ObjectSchema, type Schema, string } from 'yup';

import type { YearMonth } from '@/types';
import { compareYearMonth } from '@/utils/compare-year-month';

import {
	type ExperienceFormValues,
	findNewestPositionId,
	type PositionFormValues,
} from './helpers';

const yearMonth = () => string().defined() as unknown as Schema<YearMonth | ''>;

const positionSchema = object({
	id: string().defined(),
	title: string().trim().required('Job title is required'),
	subtitle: string().defined(),
	start: string().required('Start date is required') as unknown as Schema<YearMonth | ''>,
	end: yearMonth()
		.test('end-required-unless-newest', 'End date is required', function (value) {
			if (value) return true;
			const root = this.from?.at(-1)?.value as ExperienceFormValues | undefined;
			if (!root) return true;
			return findNewestPositionId(root.companies) === (this.parent as PositionFormValues).id;
		})
		.test('end-not-before-start', "End date can't be before the start date", function (value) {
			const { start } = this.parent as PositionFormValues;
			if (!value || !start) return true;
			return compareYearMonth(value, start) >= 0;
		}),
	duties: array(object({ id: string().defined(), text: string().defined() })).defined(),
});

const companySchema = object({
	id: string().defined(),
	name: string().trim().required('Company name is required'),
	location: string().defined(),
	positions: array(positionSchema).min(1, 'Add at least one position').defined(),
});

export const experienceSchema = object({
	companies: array(companySchema).defined(),
}) as unknown as ObjectSchema<ExperienceFormValues>;
