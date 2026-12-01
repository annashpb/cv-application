import { array, boolean, object, type Schema, string } from 'yup';

import { PALETTES } from '@/theme/palettes';
import type { LanguageLevel, PersistedState, PhotoPosition, PhotoShape, TemplateId } from '@/types';

const YEAR_MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;
const PHOTO_DATA_URL = /^data:image\/(png|jpe?g);base64,/i;

const LEVELS: LanguageLevel[] = ['Native', 'C2', 'C1', 'B2', 'B1', 'A2', 'A1'];
const TEMPLATES: TemplateId[] = ['classic', 'material', 'fancy'];
const SHAPES: PhotoShape[] = ['circle', 'rounded', 'square'];
const POSITIONS: PhotoPosition[] = ['left', 'right'];

const text = () => string().defined();
const optionalText = () => string().optional();
const yearMonth = () => string().defined().matches(YEAR_MONTH);
const optionalYearMonth = () => string().optional().matches(YEAR_MONTH);

const skill = object({ id: text(), label: text(), highlighted: boolean().defined() });

const general = object({
	name: text(),
	jobTitle: text(),
	email: text(),
	phone: optionalText(),
	location: optionalText(),
	linkedinUrl: optionalText(),
	photo: string().optional().matches(PHOTO_DATA_URL),
	about: text(),
	extra: text(),
});

const indicators = object({
	technicalMode: string()
		.defined()
		.oneOf(['plain', 'grouped'] as const),
	technicalSkills: array().of(skill).defined(),
	technicalGroups: array()
		.of(object({ id: text(), name: text(), skills: array().of(skill).defined() }))
		.defined(),
	softSkills: array()
		.of(object({ id: text(), label: text() }))
		.defined(),
	languages: array()
		.of(
			object({
				id: text(),
				language: text(),
				level: string().defined().oneOf(LEVELS),
				note: optionalText(),
			}),
		)
		.defined(),
});

const position = object({
	id: text(),
	title: text(),
	subtitle: optionalText(),
	start: yearMonth(),
	end: optionalYearMonth(),
	duties: array()
		.of(object({ id: text(), text: text() }))
		.defined(),
});

const cv = object({
	general: general.defined(),
	indicators: indicators.defined(),
	experience: array()
		.of(
			object({
				id: text(),
				name: text(),
				location: optionalText(),
				positions: array().of(position).defined(),
			}),
		)
		.defined(),
	previousExperience: array()
		.of(
			object({ id: text(), company: text(), title: text(), start: yearMonth(), end: yearMonth() }),
		)
		.defined(),
	education: array()
		.of(
			object({
				id: text(),
				school: text(),
				speciality: text(),
				start: yearMonth(),
				end: optionalYearMonth(),
			}),
		)
		.defined(),
});

const appearance = object({
	template: string().defined().oneOf(TEMPLATES),
	paletteId: string()
		.defined()
		.oneOf(PALETTES.map((p) => p.id)),
	photoShape: string().defined().oneOf(SHAPES),
	photoPosition: string().defined().oneOf(POSITIONS),
	yearsOnly: object({
		previousExperience: boolean().defined(),
		education: boolean().defined(),
	}).defined(),
});

const schema = object({ cv: cv.defined(), appearance: appearance.defined() });

// yup infers `string` for enum fields; the oneOf lists above narrow them to the
// PersistedState unions, so a single cast at this boundary is safe.
export const persistedStateSchema = schema as unknown as Schema<PersistedState>;
