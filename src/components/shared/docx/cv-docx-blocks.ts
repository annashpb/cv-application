import {
	AlignmentType,
	BorderStyle,
	ExternalHyperlink,
	ImageRun,
	Paragraph,
	ShadingType,
	TabStopType,
	TextRun,
} from 'docx';

import { PDF_COLORS } from '@/theme/pdf-colors';
import type { CvView, CvViewCompany, CvViewSkillGroup } from '@/types';

import type { RichTextContext } from './rich-text-to-docx';
import { richTextToDocx } from './rich-text-to-docx';
import { pxToHalfPoints, pxToImagePixels, pxToTwips, toDocxColor } from './units';

export const BODY_PX = 10;
const PAGE_MARGIN_PX = 40;
export const A4_WIDTH_TWIPS = 11906;
export const A4_HEIGHT_TWIPS = 16838;
export const TEXT_WIDTH_TWIPS = A4_WIDTH_TWIPS - 2 * pxToTwips(PAGE_MARGIN_PX);
export const PAGE_MARGIN_TWIPS = pxToTwips(PAGE_MARGIN_PX);
const PHOTO_PX = pxToImagePixels(72);
const SEPARATOR = ' · ';

const size = (px: number) => pxToHalfPoints(px);
const color = (hex: string) => toDocxColor(hex);
const spacing = (beforePx: number, afterPx: number) => ({
	before: pxToTwips(beforePx),
	after: pxToTwips(afterPx),
});

function decodePhoto(dataUrl: string): { data: Uint8Array; type: 'png' | 'jpg' } | undefined {
	const match = /^data:image\/(png|jpe?g);base64,(.*)$/i.exec(dataUrl);
	if (!match?.[2]) return undefined;
	try {
		const binary = atob(match[2]);
		const data = Uint8Array.from(binary, (char) => char.codePointAt(0) ?? 0);
		return { data, type: match[1]?.toLowerCase() === 'png' ? 'png' : 'jpg' };
	} catch {
		// Malformed base64: render the document without the photo rather than failing the download.
		return undefined;
	}
}

export function createHeading(view: CvView, text: string): Paragraph {
	const isClassic = view.appearance.template === 'classic';
	return new Paragraph({
		spacing: spacing(12, 4),
		keepNext: true,
		children: [
			new TextRun({
				text: isClassic ? text.toUpperCase() : text,
				bold: true,
				size: size(isClassic ? 11 : 13),
				color: color(view.palette.main),
			}),
		],
	});
}

export function createHeader(view: CvView): Paragraph[] {
	const { header, palette, appearance } = view;
	const result: Paragraph[] = [];
	const photo = header.photo ? decodePhoto(header.photo) : undefined;
	if (photo) {
		result.push(
			new Paragraph({
				alignment: appearance.photoPosition === 'right' ? AlignmentType.RIGHT : AlignmentType.LEFT,
				children: [
					new ImageRun({
						type: photo.type,
						data: photo.data,
						transformation: { width: PHOTO_PX, height: PHOTO_PX },
					}),
				],
			}),
		);
	}
	result.push(
		new Paragraph({
			children: [
				new TextRun({ text: header.name, bold: true, size: size(22), color: color(palette.main) }),
			],
		}),
	);
	if (header.jobTitle) {
		result.push(
			new Paragraph({
				children: [
					new TextRun({ text: header.jobTitle, size: size(12), color: color(palette.accent) }),
				],
			}),
		);
	}
	const contactRuns = header.contacts.flatMap((contact, index) => {
		const run = new TextRun({
			text: contact.label,
			color: color(contact.href ? palette.accent : PDF_COLORS.text),
			underline: contact.href ? {} : undefined,
		});
		const item = contact.href
			? new ExternalHyperlink({ link: contact.href, children: [run] })
			: run;
		return index > 0 ? [new TextRun({ text: SEPARATOR }), item] : [item];
	});
	if (contactRuns.length > 0) {
		result.push(new Paragraph({ spacing: spacing(2, 4), children: contactRuns }));
	}
	return result;
}

export function createRichText(nodes: CvView['about'], ctx: RichTextContext): Paragraph[] {
	return richTextToDocx(nodes, ctx);
}

export function createQuote(view: CvView, ctx: RichTextContext): Paragraph[] {
	const { palette } = view;
	return createRichText(view.extra, {
		...ctx,
		paragraph: {
			indent: { left: pxToTwips(10) },
			spacing: spacing(6, 6),
			border: {
				left: { style: BorderStyle.SINGLE, size: 24, space: 6, color: color(palette.main) },
			},
			shading: { type: ShadingType.CLEAR, fill: color(palette.tint), color: 'auto' },
		},
	});
}

function skillGroupParagraph(group: CvViewSkillGroup): Paragraph {
	const runs = group.items.flatMap((item, index) => {
		const run = new TextRun({ text: item.label, bold: item.highlighted });
		return index > 0 ? [new TextRun({ text: SEPARATOR }), run] : [run];
	});
	const name = group.name ? [new TextRun({ text: `${group.name}: `, bold: true })] : [];
	return new Paragraph({ spacing: spacing(0, 2), children: [...name, ...runs] });
}

export const createSkills = (view: CvView): Paragraph[] => view.skills.map(skillGroupParagraph);

export function createLine(items: string[]): Paragraph {
	return new Paragraph({ children: [new TextRun({ text: items.join(SEPARATOR) })] });
}

function datedLine(left: TextRun[], dates: string): Paragraph {
	return new Paragraph({
		tabStops: [{ type: TabStopType.RIGHT, position: TEXT_WIDTH_TWIPS }],
		children: [...left, new TextRun({ text: `\t${dates}`, color: color(PDF_COLORS.muted) })],
	});
}

export function createCompany(company: CvViewCompany): Paragraph[] {
	const muted = (text: string) => new TextRun({ text, color: color(PDF_COLORS.muted) });
	const head = [
		new TextRun({ text: company.name, bold: true }),
		...(company.location ? [muted(`, ${company.location}`)] : []),
	];
	const result = [datedLine(head, company.dates)];
	for (const position of company.positions) {
		result.push(datedLine([new TextRun({ text: position.title, bold: true })], position.dates));
		if (position.subtitle) {
			result.push(new Paragraph({ children: [muted(position.subtitle)] }));
		}
		for (const duty of position.duties) {
			result.push(new Paragraph({ bullet: { level: 0 }, children: [new TextRun({ text: duty })] }));
		}
	}
	return result;
}

export function createDatedRow(left: string, dates: string): Paragraph {
	return datedLine([new TextRun({ text: left })], dates);
}
