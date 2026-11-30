import { array, boolean, mixed, object, type ObjectSchema, string, ValidationError } from 'yup';

import type { LanguageLevel, Skill } from '@/types';

import type { IndicatorsFormValues, LanguageFormValues } from './helpers';

const normalize = (value: string | undefined) => (value ?? '').trim().toLowerCase();

// Reports every repeated value on the later rows, at the field path of that row.
function findDuplicates(
	values: readonly string[],
	field: string,
	basePath: string,
	message: string,
	createError: (params: { path: string; message: string }) => ValidationError,
): ValidationError | true {
	const seen = new Set<string>();
	const errors: ValidationError[] = [];
	values.forEach((value, index) => {
		const key = normalize(value);
		if (key === '') return;
		if (seen.has(key)) {
			errors.push(createError({ path: `${basePath}[${index}].${field}`, message }));
		}
		seen.add(key);
	});
	if (errors.length === 0) return true;
	return new ValidationError(errors);
}

const skillItem = object({
	id: string().defined(),
	label: string().trim().required('Skill is required'),
	highlighted: boolean().defined(),
});

const looseSkillItem = object({
	id: string().defined(),
	label: string().defined(),
	highlighted: boolean().defined(),
});

function skillList(strict: boolean) {
	return array(strict ? skillItem : looseSkillItem)
		.defined()
		.test('no-duplicate-skills', 'This skill is already listed', function (value) {
			if (!strict) return true;
			return findDuplicates(
				(value ?? []).map((skill: Skill) => skill.label),
				'label',
				this.path,
				'This skill is already listed',
				this.createError.bind(this),
			);
		});
}

const strictGroups = array(
	object({
		id: string().defined(),
		name: string().trim().required('Group name is required'),
		skills: skillList(true).min(1, 'Add at least one skill'),
	}),
).defined();

const looseGroups = array(
	object({
		id: string().defined(),
		name: string().defined(),
		skills: skillList(false),
	}),
).defined();

const languageSchema = object({
	id: string().defined(),
	language: string().trim().required('Language is required'),
	level: mixed<LanguageLevel | ''>()
		.defined()
		.test('level-required', 'Level is required', (value) => Boolean(value)),
	note: string().defined(),
});

export const indicatorsSchema = object({
	technicalMode: string().oneOf(['plain', 'grouped']).defined(),
	technicalSkills: array().when('technicalMode', {
		is: 'plain',
		then: () => skillList(true),
		otherwise: () => skillList(false),
	}),
	technicalGroups: array().when('technicalMode', {
		is: 'grouped',
		then: () => strictGroups,
		otherwise: () => looseGroups,
	}),
	softSkills: array(
		object({
			id: string().defined(),
			label: string().trim().required('Strength is required'),
		}),
	).defined(),
	languages: array(languageSchema)
		.defined()
		.test('no-duplicate-languages', 'This language is already listed', function (value) {
			return findDuplicates(
				((value ?? []) as LanguageFormValues[]).map((item) => item.language),
				'language',
				this.path,
				'This language is already listed',
				this.createError.bind(this),
			);
		}),
}) as unknown as ObjectSchema<IndicatorsFormValues>;
