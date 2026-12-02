import type { Paragraph } from 'docx';
import { Document, LevelFormat } from 'docx';

import { PDF_FONTS } from '@/theme/font-families';
import { PDF_COLORS } from '@/theme/pdf-colors';
import type { CvView } from '@/types';

import {
	A4_HEIGHT_TWIPS,
	A4_WIDTH_TWIPS,
	BODY_PX,
	createCompany,
	createDatedRow,
	createHeader,
	createHeading,
	createLine,
	createQuote,
	createRichText,
	createSkills,
	PAGE_MARGIN_TWIPS,
} from './cv-docx-blocks';
import { pxToHalfPoints, pxToTwips, toDocxColor } from './units';

const ORDERED_REFERENCE = 'cv-ordered';

type SectionId =
	| 'summary'
	| 'extra'
	| 'skills'
	| 'strengths'
	| 'languages'
	| 'experience'
	| 'previous'
	| 'education';

const CLASSIC_ORDER: SectionId[] = [
	'summary',
	'extra',
	'skills',
	'strengths',
	'languages',
	'experience',
	'previous',
	'education',
];
const FANCY_ORDER: SectionId[] = [
	'summary',
	'extra',
	'experience',
	'previous',
	'skills',
	'strengths',
	'languages',
	'education',
];

export function buildCvDocx(view: CvView): Document {
	let listInstance = 0;
	const ctx = {
		accent: view.palette.accent,
		orderedReference: ORDERED_REFERENCE,
		nextListInstance: () => ++listInstance,
	};
	const section = (title: string, body: Paragraph[]): Paragraph[] => [
		createHeading(view, title),
		...body,
	];

	const sections: Record<SectionId, () => Paragraph[]> = {
		summary: () =>
			view.about.length > 0 ? section('Summary', createRichText(view.about, ctx)) : [],
		extra: () => (view.extra.length > 0 ? createQuote(view, ctx) : []),
		skills: () => (view.skills.length > 0 ? section('Skills', createSkills(view)) : []),
		strengths: () =>
			view.strengths.length > 0 ? section('Strengths', [createLine(view.strengths)]) : [],
		languages: () =>
			view.languages.length > 0
				? section('Languages', [createLine(view.languages.map((language) => language.label))])
				: [],
		experience: () =>
			view.experience.length > 0
				? section(
						'Experience',
						view.experience.flatMap((company) => createCompany(company)),
					)
				: [],
		previous: () =>
			view.previousExperience.length > 0
				? section(
						'Previous experience',
						view.previousExperience.map((job) =>
							createDatedRow(`${job.title} — ${job.company}`, job.dates),
						),
					)
				: [],
		education: () =>
			view.education.length > 0
				? section(
						'Education',
						view.education.map((entry) =>
							createDatedRow(`${entry.school} — ${entry.speciality}`, entry.dates),
						),
					)
				: [],
	};

	const order = view.appearance.template === 'fancy' ? FANCY_ORDER : CLASSIC_ORDER;
	const children = [...createHeader(view), ...order.flatMap((id) => sections[id]())];

	return new Document({
		title: view.header.name,
		styles: {
			default: {
				document: {
					run: {
						font: PDF_FONTS[view.appearance.template].family,
						size: pxToHalfPoints(BODY_PX),
						color: toDocxColor(PDF_COLORS.text),
					},
				},
			},
		},
		numbering: {
			config: [
				{
					reference: ORDERED_REFERENCE,
					levels: [
						{
							level: 0,
							format: LevelFormat.DECIMAL,
							text: '%1.',
							style: { paragraph: { indent: { left: pxToTwips(36), hanging: pxToTwips(18) } } },
						},
					],
				},
			],
		},
		sections: [
			{
				properties: {
					page: {
						size: { width: A4_WIDTH_TWIPS, height: A4_HEIGHT_TWIPS },
						margin: {
							top: PAGE_MARGIN_TWIPS,
							right: PAGE_MARGIN_TWIPS,
							bottom: PAGE_MARGIN_TWIPS,
							left: PAGE_MARGIN_TWIPS,
						},
					},
				},
				children,
			},
		],
	});
}
