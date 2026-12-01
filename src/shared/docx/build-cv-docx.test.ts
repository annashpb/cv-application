import { describe, expect, it } from 'vitest';

import { DEFAULT_APPEARANCE } from '@/store';
import { docxFiles, docxParagraphs, docxPart } from '@/test/docx-text';
import { SAMPLE_CV } from '@/test/fixtures/sample-cv';
import { getPalette } from '@/theme/palettes';
import type { Appearance, CvData, TemplateId } from '@/types';
import { buildCvView } from '@/utils/build-cv-view';

import { buildCvDocx } from './build-cv-docx';

const PNG =
	'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';

function view(template: TemplateId, cv: CvData = SAMPLE_CV, extra: Partial<Appearance> = {}) {
	return buildCvView(cv, { ...DEFAULT_APPEARANCE, template, ...extra });
}

describe('buildCvDocx', () => {
	it('builds a Material document with all content in order', async () => {
		const v = view('material');
		const texts = await docxParagraphs(buildCvDocx(v));
		const all = texts.join('\n');
		expect(all).toContain(v.header.name);
		expect(all).toContain(v.header.jobTitle);
		for (const company of v.experience) {
			expect(all).toContain(company.name);
			for (const position of company.positions) {
				for (const duty of position.duties) expect(all).toContain(duty);
			}
		}
		const index = (heading: string) => texts.indexOf(heading);
		expect(index('Summary')).toBeGreaterThan(-1);
		expect(index('Skills')).toBeGreaterThan(-1);
		expect(index('Summary')).toBeLessThan(index('Experience'));
		expect(index('Skills')).toBeLessThan(index('Experience'));
	});

	it('puts Experience before Skills in Fancy and Education last', async () => {
		const texts = await docxParagraphs(buildCvDocx(view('fancy')));
		expect(texts.indexOf('Experience')).toBeLessThan(texts.indexOf('Skills'));
		const headings = [
			'Summary',
			'Experience',
			'Previous experience',
			'Skills',
			'Strengths',
			'Languages',
			'Education',
		];
		const present = texts.filter((t) => headings.includes(t));
		expect(present.at(-1)).toBe('Education');
	});

	it('uppercases Classic headings and colours them with palette.main', async () => {
		const v = view('classic');
		const doc = buildCvDocx(v);
		expect(await docxParagraphs(doc)).toContain('SUMMARY');
		const xml = await docxPart(doc, 'word/document.xml');
		expect(xml).toContain(
			`w:color w:val="${getPalette(v.appearance.paletteId).main.slice(1).toUpperCase()}"`,
		);
	});

	it('omits an empty Education section', async () => {
		const texts = await docxParagraphs(
			buildCvDocx(view('material', { ...SAMPLE_CV, education: [] })),
		);
		expect(texts).not.toContain('Education');
	});

	it('embeds the photo only when there is one', async () => {
		const withPhoto = buildCvDocx(
			view('material', { ...SAMPLE_CV, general: { ...SAMPLE_CV.general, photo: PNG } }),
		);
		const files = Object.keys(await docxFiles(withPhoto));
		expect(files.some((f) => f.startsWith('word/media/'))).toBe(true);
		const without = Object.keys(await docxFiles(buildCvDocx(view('material'))));
		expect(without.some((f) => f.startsWith('word/media/'))).toBe(false);
	});

	it('renders without the photo when its base64 is malformed', async () => {
		const bad = view('material', {
			...SAMPLE_CV,
			general: { ...SAMPLE_CV.general, photo: 'data:image/png;base64,!!!' },
		});
		const doc = buildCvDocx(bad);
		const files = Object.keys(await docxFiles(doc));
		expect(files.some((f) => f.startsWith('word/media/'))).toBe(false);
	});

	it('names the template font', async () => {
		const doc = buildCvDocx(view('classic'));
		const xml =
			(await docxPart(doc, 'word/document.xml')) + (await docxPart(doc, 'word/styles.xml'));
		expect(xml).toContain('Source Serif 4');
	});
});

describe('buildCvDocx details', () => {
	const withPhoto = (position: 'left' | 'right') =>
		view(
			'material',
			{ ...SAMPLE_CV, general: { ...SAMPLE_CV.general, photo: PNG } },
			{
				photoPosition: position,
			},
		);

	async function photoParagraph(position: 'left' | 'right') {
		const xml = await docxPart(buildCvDocx(withPhoto(position)), 'word/document.xml');
		return (
			(xml.match(/<w:p[ >][\s\S]*?<\/w:p>/g) ?? []).find((p) => p.includes('<w:drawing>')) ?? ''
		);
	}

	it('right-aligns the photo for photoPosition right', async () => {
		expect(await photoParagraph('right')).toContain('<w:jc w:val="right"/>');
	});

	it('left-aligns the photo for photoPosition left', async () => {
		const paragraph = await photoParagraph('left');
		expect(paragraph).not.toContain('w:val="right"');
		expect(paragraph).toContain('<w:jc w:val="left"/>');
	});

	it('keeps lists inside Extra free of a flat indent override', async () => {
		const xml = await docxPart(buildCvDocx(view('material')), 'word/document.xml');
		const items = (xml.match(/<w:p[ >][\s\S]*?<\/w:p>/g) ?? []).filter(
			(p) => p.includes('<w:numPr>') && p.includes('<w:pBdr>'),
		);
		expect(items.length).toBe(2);
		for (const item of items) {
			expect(item).not.toContain('<w:ind');
			expect(item).toContain('<w:pBdr>');
		}
	});

	it('sets A4 page size', async () => {
		const xml = await docxPart(buildCvDocx(view('material')), 'word/document.xml');
		expect(xml).toContain('w:w="11906"');
	});
});
