// @vitest-environment node
import { Document } from '@react-pdf/renderer';
import { describe, expect, it } from 'vitest';

import { DEFAULT_APPEARANCE } from '@/store/defaults';
import { SAMPLE_CV } from '@/test/fixtures/sample-cv';
import { renderPdfText } from '@/test/pdf-text';
import type { CvData, TemplateId } from '@/types';
import { buildCvView } from '@/utils/build-cv-view';

import { ClassicTemplate } from '../classic-template';
import { MaterialTemplate } from '../material-template';

const TEMPLATES = { classic: ClassicTemplate, material: MaterialTemplate };

async function render(template: 'classic' | 'material', cv: CvData = SAMPLE_CV) {
	const view = buildCvView(cv, { ...DEFAULT_APPEARANCE, template: template as TemplateId });
	const Template = TEMPLATES[template];
	const pages = await renderPdfText(
		<Document>
			<Template view={view} />
		</Document>,
	);
	return pages.join(' ');
}

// Neutral copy so heading words never appear in body text.
const PLAIN_CV: CvData = {
	...SAMPLE_CV,
	general: { ...SAMPLE_CV.general, about: '<p>Builds apps.</p>', extra: '' },
	indicators: {
		...SAMPLE_CV.indicators,
		technicalGroups: SAMPLE_CV.indicators.technicalGroups.map((g, i) => ({
			...g,
			name: i === 0 ? 'Core' : 'Stack',
		})),
	},
};

const find = (text: string, pattern: RegExp) => text.search(pattern);

describe('single-column templates', () => {
	it.each(['classic', 'material'] as const)(
		'%s shows every heading in order',
		async (t) => {
			const text = await render(t, PLAIN_CV);
			const positions = [
				find(text, /summary/i),
				find(text, /skills/i),
				find(text, /strengths/i),
				find(text, /languages/i),
				find(text, /(?<!previous )experience/i),
				find(text, /previous experience/i),
				find(text, /education/i),
			];
			positions.forEach((p) => expect(p).toBeGreaterThanOrEqual(0));
			expect([...positions].sort((a, b) => a - b)).toEqual(positions);
		},
		20000,
	);

	it.each(['classic', 'material'] as const)(
		'%s omits empty sections',
		async (t) => {
			const text = await render(t, {
				...PLAIN_CV,
				experience: [],
				indicators: { ...PLAIN_CV.indicators, languages: [] },
			});
			expect(find(text, /languages/i)).toBe(-1);
			expect(text).not.toContain('English');
			expect(find(text, /(?<!previous )experience/i)).toBe(-1);
			expect(find(text, /previous experience/i)).toBeGreaterThanOrEqual(0);
		},
		20000,
	);

	it('shows grouped skills as one line per group', async () => {
		const text = await render('classic', PLAIN_CV);
		expect(text).toContain('Stack: React · Redux · Next.js');
	}, 20000);

	it('shows the open position as present', async () => {
		const text = await render('material');
		expect(text).toContain('Mar 2022 – present');
	}, 20000);

	it('shows language lines with notes', async () => {
		const text = await render('classic');
		expect(text).toContain('English — C1 (IELTS 7.5)');
	}, 20000);

	it('writes Classic headings in capitals and Material headings in normal case', async () => {
		const classic = await render('classic', PLAIN_CV);
		const material = await render('material', PLAIN_CV);
		expect(classic).toContain('SUMMARY');
		expect(classic).not.toContain('Summary');
		expect(material).toContain('Summary');
		expect(material).not.toContain('SUMMARY');
	}, 20000);

	it('shows plain skills as one line joined with middle dots', async () => {
		const plain: CvData = {
			...PLAIN_CV,
			indicators: {
				...PLAIN_CV.indicators,
				technicalMode: 'plain',
				technicalSkills: [
					{ id: 'a', label: 'Alpha', highlighted: true },
					{ id: 'b', label: 'Beta', highlighted: false },
					{ id: 'c', label: 'Gamma', highlighted: false },
				],
			},
		};
		const text = await render('material', plain);
		expect(text).toContain('Alpha · Beta · Gamma');
	}, 20000);

	it('joins strengths with middle dots', async () => {
		const text = await render('classic');
		expect(text).toContain('Communication · Mentoring · Ownership · Curiosity · Collaboration');
	}, 20000);

	it('shows company location, dates and duties as bullet rows', async () => {
		const text = await render('classic');
		expect(text).toContain('Acme Corp, Remote');
		expect(text).toContain('Mar 2022 – present');
		expect(text).toContain('• Led the migration to a design system.');
	}, 20000);

	it('shows previous experience and education as one row each', async () => {
		const text = await render('material');
		expect(text).toContain('Intern, Initech Jun 2014 – Dec 2014');
		expect(text).toContain('Computer Science, Kyiv Polytechnic Institute Sep 2010 – Jun 2015');
	}, 20000);

	it('shows Extra between Summary and Skills without a heading of its own', async () => {
		const text = await render('material');
		const summary = text.indexOf('Summary');
		const extra = text.indexOf('Open to remote roles');
		const skills = text.indexOf('Skills');
		expect(extra).toBeGreaterThan(summary);
		expect(extra).toBeLessThan(skills);
		expect(text).not.toMatch(/extra/i);
	}, 20000);
});
