import type { Indicators, LanguageLevel, Skill, SkillGroup } from '@/types';
import { createId } from '@/utils/create-id';

export const LANGUAGES: readonly string[] = [
	'Afrikaans',
	'Albanian',
	'Arabic',
	'Armenian',
	'Azerbaijani',
	'Basque',
	'Belarusian',
	'Bengali',
	'Bosnian',
	'Bulgarian',
	'Catalan',
	'Chinese (Cantonese)',
	'Chinese (Mandarin)',
	'Croatian',
	'Czech',
	'Danish',
	'Dutch',
	'English',
	'Estonian',
	'Filipino',
	'Finnish',
	'French',
	'Georgian',
	'German',
	'Greek',
	'Gujarati',
	'Hebrew',
	'Hindi',
	'Hungarian',
	'Icelandic',
	'Indonesian',
	'Irish',
	'Italian',
	'Japanese',
	'Kazakh',
	'Korean',
	'Latvian',
	'Lithuanian',
	'Macedonian',
	'Malay',
	'Maltese',
	'Norwegian',
	'Persian',
	'Polish',
	'Portuguese',
	'Punjabi',
	'Romanian',
	'Russian',
	'Serbian',
	'Slovak',
	'Slovenian',
	'Spanish',
	'Swahili',
	'Swedish',
	'Tamil',
	'Thai',
	'Turkish',
	'Ukrainian',
	'Urdu',
	'Uzbek',
	'Vietnamese',
	'Welsh',
	'Yoruba',
];

export const LANGUAGE_LEVELS: readonly { value: LanguageLevel; label: string }[] = [
	{ value: 'Native', label: 'Native' },
	{ value: 'C2', label: 'C2 · Proficient' },
	{ value: 'C1', label: 'C1 · Advanced' },
	{ value: 'B2', label: 'B2 · Upper intermediate' },
	{ value: 'B1', label: 'B1 · Intermediate' },
	{ value: 'A2', label: 'A2 · Elementary' },
	{ value: 'A1', label: 'A1 · Beginner' },
];

export interface LanguageFormValues {
	id: string;
	language: string;
	level: LanguageLevel | '';
	note: string;
}

export interface IndicatorsFormValues {
	technicalMode: 'plain' | 'grouped';
	technicalSkills: Skill[];
	technicalGroups: SkillGroup[];
	softSkills: { id: string; label: string }[];
	languages: LanguageFormValues[];
}

export function createEmptySkill(): Skill {
	return { id: createId(), label: '', highlighted: false };
}

export function createEmptyGroup(): SkillGroup {
	return { id: createId(), name: '', skills: [createEmptySkill()] };
}

export function createEmptyLanguage(): LanguageFormValues {
	return { id: createId(), language: '', level: '', note: '' };
}

export function toIndicatorsFormValues(indicators: Indicators): IndicatorsFormValues {
	return {
		technicalMode: indicators.technicalMode,
		technicalSkills: indicators.technicalSkills.map((skill) => ({ ...skill })),
		technicalGroups: indicators.technicalGroups.map((group) => ({
			...group,
			skills: group.skills.map((skill) => ({ ...skill })),
		})),
		softSkills: indicators.softSkills.map((strength) => ({ ...strength })),
		languages: indicators.languages.map((language) => ({
			...language,
			note: language.note ?? '',
		})),
	};
}

function trimSkill(skill: Skill): Skill {
	return { ...skill, label: skill.label.trim() };
}

export function fromIndicatorsFormValues(values: IndicatorsFormValues): Indicators {
	return {
		technicalMode: values.technicalMode,
		technicalSkills: values.technicalSkills.map(trimSkill),
		technicalGroups: values.technicalGroups.map((group) => ({
			...group,
			name: group.name.trim(),
			skills: group.skills.map(trimSkill),
		})),
		softSkills: values.softSkills.map((strength) => ({
			...strength,
			label: strength.label.trim(),
		})),
		languages: values.languages.map((language) => {
			const note = language.note.trim();
			return {
				id: language.id,
				language: language.language.trim(),
				level: language.level as LanguageLevel,
				note: note === '' ? undefined : note,
			};
		}),
	};
}
