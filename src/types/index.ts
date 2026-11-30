export type Id = string; // crypto.randomUUID()
export type YearMonth = `${number}-${string}`; // "2025-12"
export type RichText = string; // sanitised HTML from Tiptap (whitelisted tags)

export interface General {
  name: string;
  jobTitle: string; // required
  email: string; // required
  phone?: string;
  location?: string; // from reference CV
  linkedinUrl?: string; // optional, validated if present
  photo?: string; // cropped square JPEG data URL
  about: RichText;
  extra: RichText; // renders as a quote block
}

export interface Skill {
  id: Id;
  label: string;
  highlighted: boolean;
}
export interface SkillGroup {
  id: Id;
  name: string;
  skills: Skill[];
}

export type LanguageLevel = 'Native' | 'C2' | 'C1' | 'B2' | 'B1' | 'A2' | 'A1';
export interface Language {
  id: Id;
  language: string;
  level: LanguageLevel;
  note?: string;
}

export interface Indicators {
  technicalMode: 'plain' | 'grouped';
  technicalSkills: Skill[]; // used when plain
  technicalGroups: SkillGroup[]; // used when grouped
  softSkills: { id: Id; label: string }[];
  languages: Language[];
}

export interface Position {
  id: Id;
  title: string;
  subtitle?: string; // project · stack line
  start: YearMonth;
  end?: YearMonth; // empty = "present"
  duties: { id: Id; text: string }[];
}
export interface Company {
  id: Id;
  name: string;
  location?: string;
  positions: Position[];
}

export interface PreviousJob {
  id: Id;
  company: string;
  title: string;
  start: YearMonth;
  end: YearMonth;
}
export interface Education {
  id: Id;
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
export type PaletteId = string;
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
