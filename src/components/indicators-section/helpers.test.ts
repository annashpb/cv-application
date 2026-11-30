import { describe, expect, it } from 'vitest';

import { createEmptyCv } from '@/store';

import {
	createEmptyGroup,
	createEmptyLanguage,
	createEmptySkill,
	fromIndicatorsFormValues,
	LANGUAGE_LEVELS,
	LANGUAGES,
	toIndicatorsFormValues,
} from './helpers';

const base = () => toIndicatorsFormValues(createEmptyCv().indicators);

describe('indicators helpers', () => {
	it('has a unique, sizeable language list with the common ones', () => {
		expect(new Set(LANGUAGES).size).toBe(LANGUAGES.length);
		expect(LANGUAGES.length).toBeGreaterThanOrEqual(55);
		for (const name of [
			'English',
			'Spanish',
			'French',
			'German',
			'Ukrainian',
			'Polish',
			'Chinese (Mandarin)',
			'Arabic',
			'Hindi',
			'Japanese',
		]) {
			expect(LANGUAGES).toContain(name);
		}
		expect([...LANGUAGES]).toEqual([...LANGUAGES].sort((a, b) => a.localeCompare(b)));
	});

	it('lists levels from Native down to A1', () => {
		expect(LANGUAGE_LEVELS.map((l) => l.value)).toEqual([
			'Native',
			'C2',
			'C1',
			'B2',
			'B1',
			'A2',
			'A1',
		]);
		expect(LANGUAGE_LEVELS[1]?.label).toBe('C2 · Proficient');
	});

	it('creates empty items', () => {
		expect(createEmptySkill().highlighted).toBe(false);
		expect(createEmptyGroup().skills).toHaveLength(1);
		expect(createEmptyLanguage().level).toBe('');
	});

	it('trims strings and turns a blank note into undefined', () => {
		const result = fromIndicatorsFormValues({
			...base(),
			languages: [{ ...createEmptyLanguage(), language: ' English ', level: 'B2', note: '  ' }],
		});
		expect(result.languages[0]).toEqual({
			id: expect.any(String),
			language: 'English',
			level: 'B2',
			note: undefined,
		});
	});

	it('maps an undefined note to an empty string', () => {
		const values = toIndicatorsFormValues({
			...createEmptyCv().indicators,
			languages: [{ id: 'l', language: 'English', level: 'B2' }],
		});
		expect(values.languages[0]?.note).toBe('');
	});

	it('keeps both skill lists whatever the mode', () => {
		const result = fromIndicatorsFormValues({
			...base(),
			technicalMode: 'grouped',
			technicalSkills: [{ ...createEmptySkill(), label: ' React ' }],
			technicalGroups: [
				{ id: 'g', name: ' Web ', skills: [{ ...createEmptySkill(), label: 'TS' }] },
			],
			softSkills: [{ id: 's', label: ' Calm ' }],
		});
		expect(result.technicalMode).toBe('grouped');
		expect(result.technicalSkills[0]?.label).toBe('React');
		expect(result.technicalGroups[0]?.name).toBe('Web');
		expect(result.technicalGroups[0]?.skills[0]?.label).toBe('TS');
		expect(result.softSkills[0]?.label).toBe('Calm');
	});
});
