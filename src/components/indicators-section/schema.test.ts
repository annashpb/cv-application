import { describe, expect, it } from 'vitest';
import { ValidationError } from 'yup';

import { createEmptyCv } from '@/store';
import type { LanguageLevel } from '@/types';

import {
	createEmptyGroup,
	createEmptyLanguage,
	createEmptySkill,
	type IndicatorsFormValues,
	toIndicatorsFormValues,
} from './helpers';
import { indicatorsSchema } from './schema';

const base = (): IndicatorsFormValues => toIndicatorsFormValues(createEmptyCv().indicators);
const skill = (label: string) => ({ ...createEmptySkill(), label });
const lang = (language: string, level: LanguageLevel | '' = 'B2') => ({
	...createEmptyLanguage(),
	language,
	level,
});
const errorsOf = (values: IndicatorsFormValues) =>
	indicatorsSchema
		.validate(values, { abortEarly: false })
		.then(() => [] as string[][])
		.catch((e: ValidationError) => e.inner.map((i) => [i.path ?? '', i.message]));

describe('indicatorsSchema', () => {
	it('empty indicators are valid', async () => {
		expect(await indicatorsSchema.isValid(base())).toBe(true);
	});

	it('blank skill is invalid in plain mode', async () => {
		await expect(
			indicatorsSchema.validate({ ...base(), technicalSkills: [skill(' ')] }),
		).rejects.toThrow('Skill is required');
	});

	it('unfinished group does not block plain mode', async () => {
		expect(
			await indicatorsSchema.isValid({
				...base(),
				technicalGroups: [{ ...createEmptyGroup(), name: '' }],
			}),
		).toBe(true);
	});

	it('blank plain skill does not block grouped mode', async () => {
		expect(
			await indicatorsSchema.isValid({
				...base(),
				technicalMode: 'grouped',
				technicalSkills: [skill('')],
			}),
		).toBe(true);
	});

	it('group needs a name and a skill in grouped mode', async () => {
		const values = {
			...base(),
			technicalMode: 'grouped' as const,
			technicalGroups: [{ id: 'g', name: '', skills: [] }],
		};
		const err = await indicatorsSchema
			.validate(values, { abortEarly: false })
			.catch((e: ValidationError) => e.errors);
		expect(err).toEqual(
			expect.arrayContaining(['Group name is required', 'Add at least one skill']),
		);
	});

	it('requires a skill label inside a group', async () => {
		const values = {
			...base(),
			technicalMode: 'grouped' as const,
			technicalGroups: [{ id: 'g', name: 'Web', skills: [skill('')] }],
		};
		expect(await errorsOf(values)).toEqual([
			['technicalGroups[0].skills[0].label', 'Skill is required'],
		]);
	});

	it('requires a strength label', async () => {
		await expect(
			indicatorsSchema.validate({ ...base(), softSkills: [{ id: 's', label: ' ' }] }),
		).rejects.toThrow('Strength is required');
	});

	it('flags the second of two equal languages', async () => {
		const values = { ...base(), languages: [lang('English'), lang('english ')] };
		expect(await errorsOf(values)).toEqual([
			['languages[1].language', 'This language is already listed'],
		]);
	});

	it('flags a repeated skill on the later row', async () => {
		const values = { ...base(), technicalSkills: [skill('React'), skill('react')] };
		expect(await errorsOf(values)).toEqual([
			['technicalSkills[1].label', 'This skill is already listed'],
		]);
	});

	it('checks repeated skills within one group only', async () => {
		const group = (id: string) => ({ id, name: id, skills: [skill('React')] });
		const grouped = {
			...base(),
			technicalMode: 'grouped' as const,
			technicalGroups: [group('a'), group('b')],
		};
		expect(await indicatorsSchema.isValid(grouped)).toBe(true);
		const twice = {
			...grouped,
			technicalGroups: [{ id: 'a', name: 'a', skills: [skill('React'), skill('REACT')] }],
		};
		expect(await errorsOf(twice)).toEqual([
			['technicalGroups[0].skills[1].label', 'This skill is already listed'],
		]);
	});

	it('does not check duplicates in the inactive list', async () => {
		expect(
			await indicatorsSchema.isValid({
				...base(),
				technicalMode: 'grouped',
				technicalSkills: [skill('React'), skill('React')],
			}),
		).toBe(true);
	});

	it('language needs a level', async () => {
		await expect(
			indicatorsSchema.validate({ ...base(), languages: [lang('English', '')] }),
		).rejects.toThrow('Level is required');
	});

	it('language needs a name', async () => {
		await expect(indicatorsSchema.validate({ ...base(), languages: [lang(' ')] })).rejects.toThrow(
			'Language is required',
		);
	});
});
