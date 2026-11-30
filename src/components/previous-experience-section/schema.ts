import { array, object, type ObjectSchema, type Schema, string } from 'yup';

import type { YearMonth } from '@/types';
import { isEndOnOrAfterStart } from '@/utils/is-end-on-or-after-start';

import type { PreviousExperienceFormValues, PreviousJobFormValues } from './helpers';

const yearMonth = (message: string) =>
	string().required(message) as unknown as Schema<YearMonth | ''>;

const jobSchema = object({
	id: string().defined(),
	company: string().trim().required('Company is required'),
	title: string().trim().required('Job title is required'),
	start: yearMonth('Start date is required'),
	end: yearMonth('End date is required').test(
		'end-not-before-start',
		"End date can't be before the start date",
		function (value) {
			const { start } = this.parent as PreviousJobFormValues;
			return isEndOnOrAfterStart(start, value);
		},
	),
});

export const previousExperienceSchema = object({
	jobs: array(jobSchema).defined(),
}) as unknown as ObjectSchema<PreviousExperienceFormValues>;
