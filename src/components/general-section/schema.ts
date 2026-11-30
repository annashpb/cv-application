import { object, type ObjectSchema, string } from 'yup';

import { type GeneralFormValues, LINKEDIN_URL_PATTERN, PHONE_PATTERN } from './helpers';

export const generalSchema: ObjectSchema<GeneralFormValues> = object({
	name: string().trim().required('Full name is required'),
	jobTitle: string().trim().required('Job title is required'),
	email: string().trim().required('Email is required').email('Enter a valid email address'),
	phone: string()
		.trim()
		.defined()
		.test(
			'phone-format',
			'Enter a valid phone number',
			(value) => !value || PHONE_PATTERN.test(value),
		),
	location: string().defined(),
	linkedinUrl: string()
		.trim()
		.defined()
		.test(
			'linkedin-format',
			'Enter a LinkedIn profile URL, like linkedin.com/in/your-name',
			(value) => !value || LINKEDIN_URL_PATTERN.test(value),
		),
	photo: string().defined(),
	about: string().defined(),
	extra: string().defined(),
});
