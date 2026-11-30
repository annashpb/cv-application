import { array, object, type ObjectSchema, type Schema, string } from 'yup';

import type { YearMonth } from '@/types';
import { isEndOnOrAfterStart } from '@/utils/is-end-on-or-after-start';

import type { EducationFormValues, EducationItemFormValues } from './helpers';

const itemSchema = object({
	id: string().defined(),
	school: string().trim().required('School or university is required'),
	speciality: string().trim().required('Speciality is required'),
	start: string().required('Start date is required') as unknown as Schema<YearMonth | ''>,
	end: (string().defined() as unknown as Schema<YearMonth | ''>).test(
		'end-not-before-start',
		"End date can't be before the start date",
		function (value) {
			const { start } = this.parent as EducationItemFormValues;
			return isEndOnOrAfterStart(start, value);
		},
	),
});

export const educationSchema = object({
	items: array(itemSchema).defined(),
}) as unknown as ObjectSchema<EducationFormValues>;
