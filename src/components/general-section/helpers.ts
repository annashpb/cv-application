import type { General } from '@/types';

export type GeneralFormValues = Record<
	| 'name'
	| 'jobTitle'
	| 'email'
	| 'phone'
	| 'location'
	| 'linkedinUrl'
	| 'photo'
	| 'about'
	| 'extra',
	string
>;

export const LINKEDIN_URL_PATTERN = /^(https?:\/\/)?(www\.)?linkedin\.com\/in\/[\w\-%]+\/?$/i;
export const PHONE_PATTERN = /^\+?[\d\s()-]{6,20}$/;

export function normalizeLinkedinUrl(url: string): string {
	const trimmed = url.trim();
	if (!trimmed || /^https?:\/\//i.test(trimmed)) {
		return trimmed;
	}
	return `https://${trimmed}`;
}

export function toGeneralFormValues(general: General): GeneralFormValues {
	return {
		name: general.name,
		jobTitle: general.jobTitle,
		email: general.email,
		phone: general.phone ?? '',
		location: general.location ?? '',
		linkedinUrl: general.linkedinUrl ?? '',
		photo: general.photo ?? '',
		about: general.about,
		extra: general.extra,
	};
}

function optional(value: string): string | undefined {
	const trimmed = value.trim();
	return trimmed === '' ? undefined : trimmed;
}

export function fromGeneralFormValues(values: GeneralFormValues): General {
	const linkedin = optional(values.linkedinUrl);
	return {
		name: values.name.trim(),
		jobTitle: values.jobTitle.trim(),
		email: values.email.trim(),
		phone: optional(values.phone),
		location: optional(values.location),
		linkedinUrl: linkedin === undefined ? undefined : normalizeLinkedinUrl(linkedin),
		photo: optional(values.photo),
		about: values.about.trim(),
		extra: values.extra.trim(),
	};
}
