export type YearMonth = `${number}-${string}`; // "2025-12"

export interface General {
	name: string;
	jobTitle: string; // required
	email: string; // required
	phone?: string;
	location?: string; // from reference CV
	linkedinUrl?: string; // optional, validated if present
	photo?: string; // cropped square JPEG data URL
	about: string; // sanitised HTML from Tiptap (whitelisted tags)
	extra: string; // sanitised HTML; renders as a quote block
}

export interface Skill {
	id: string;
	label: string;
	highlighted: boolean;
}
export interface SkillGroup {
	id: string;
	name: string;
	skills: Skill[];
}

export type LanguageLevel = 'Native' | 'C2' | 'C1' | 'B2' | 'B1' | 'A2' | 'A1';
export interface Language {
	id: string;
	language: string;
	level: LanguageLevel;
	note?: string;
}

export interface Indicators {
	technicalMode: 'plain' | 'grouped';
	technicalSkills: Skill[]; // used when plain
	technicalGroups: SkillGroup[]; // used when grouped
	softSkills: { id: string; label: string }[];
	languages: Language[];
}

export interface Position {
	id: string; // crypto.randomUUID()
	title: string;
	subtitle?: string; // project · stack line
	start: YearMonth;
	end?: YearMonth; // empty = "present"
	duties: { id: string; text: string }[];
}
export interface Company {
	id: string;
	name: string;
	location?: string;
	positions: Position[];
}

export interface PreviousJob {
	id: string;
	company: string;
	title: string;
	start: YearMonth;
	end: YearMonth;
}
export interface Education {
	id: string;
	school: string;
	speciality: string;
	start: YearMonth;
	end?: YearMonth;
}

export interface CvData {
	general: General;
	indicators: Indicators;
	experience: Company[];
	previousExperience: PreviousJob[];
	education: Education[];
}

export type PaletteKind = 'monochromatic' | 'analogous' | 'complementary';
export type PaletteId =
	| 'indigo'
	| 'lagoon'
	| 'graphite'
	| 'claret'
	| 'ocean'
	| 'forest'
	| 'sunset'
	| 'plum-gold'
	| 'navy-coral'
	| 'teal-rose';
export interface Palette {
	id: PaletteId;
	name: string;
	kind: PaletteKind;
	main: string;
	accent: string;
	tint: string;
}

export type TemplateId = 'classic' | 'material' | 'fancy';
export type PhotoShape = 'circle' | 'rounded' | 'square';
export type PhotoPosition = 'left' | 'right';

export interface Appearance {
	template: TemplateId;
	paletteId: PaletteId;
	photoShape: PhotoShape;
	photoPosition: PhotoPosition;
	yearsOnly: { previousExperience: boolean; education: boolean };
}

// Parsed rich text (from Tiptap HTML) for PDF rendering.
export type RichNode =
	| { type: 'text'; text: string; bold?: boolean; italic?: boolean; href?: string }
	| { type: 'paragraph'; children: RichNode[] }
	| { type: 'list'; ordered: boolean; items: RichNode[][] }
	| { type: 'break' };

export interface CvViewContact {
	label: string;
	href?: string;
}
export interface CvViewSkillGroup {
	name?: string;
	items: { label: string; highlighted: boolean }[];
}
export interface CvViewPosition {
	title: string;
	subtitle?: string;
	dates: string;
	current: boolean;
	duties: string[];
}
export interface CvViewCompany {
	name: string;
	location?: string;
	dates: string;
	positions: CvViewPosition[];
}

// Display-ready model of the CV that the PDF templates render.
export interface CvView {
	appearance: Appearance;
	palette: Palette;
	header: {
		name: string;
		jobTitle: string;
		photo?: string;
		contacts: CvViewContact[];
	};
	about: RichNode[];
	extra: RichNode[];
	skills: CvViewSkillGroup[];
	strengths: string[];
	languages: { label: string }[];
	experience: CvViewCompany[];
	previousExperience: { company: string; title: string; dates: string }[];
	education: { school: string; speciality: string; dates: string }[];
}

// Shape persisted in localStorage and in JSON backups.
export interface PersistedState {
	cv: CvData;
	appearance: Appearance;
}

export interface CvBackup {
	app: 'cv-builder';
	version: number;
	cv: CvData;
	appearance: Appearance;
}

export type BackupErrorCode =
	| 'not-json-file'
	| 'too-large'
	| 'invalid-json'
	| 'not-a-backup'
	| 'newer-version'
	| 'unknown-version'
	| 'invalid-data';

export type BackupResult =
	{ ok: true; state: PersistedState } | { ok: false; error: BackupErrorCode };

export type DownloadFormat = 'pdf' | 'docx' | 'json';
