// @vitest-environment node
import { Document } from '@react-pdf/renderer';
import { describe, expect, it } from 'vitest';

import { DEFAULT_APPEARANCE } from '@/store/defaults';
import { SAMPLE_CV } from '@/test/fixtures/sample-cv';
import { renderPdfItems, renderPdfText } from '@/test/pdf-text';
import type { Appearance, CvData, Position } from '@/types';
import { buildCvView } from '@/utils/build-cv-view';

import { FancyTemplate } from '.';

const APPEARANCE: Appearance = { ...DEFAULT_APPEARANCE, template: 'fancy' };

// Group names that don't collide with section headings.
const BASE_CV: CvData = {
	...SAMPLE_CV,
	indicators: {
		...SAMPLE_CV.indicators,
		technicalGroups: SAMPLE_CV.indicators.technicalGroups.map((group, i) => ({
			...group,
			name: `Group ${i + 1}`,
		})),
	},
};

async function render(cv: CvData, appearance: Appearance = APPEARANCE) {
	const view = buildCvView(cv, appearance);
	return renderPdfText(
		<Document>
			<FancyTemplate view={view} />
		</Document>,
	);
}

function indexes(text: string, words: string[]) {
	return words.map((word) => text.indexOf(word));
}

function isAscending(values: number[]) {
	return values.every((value, i) => value >= 0 && (i === 0 || value > (values[i - 1] ?? 0)));
}

describe('FancyTemplate', () => {
	it('puts main-column and sidebar headings in their order', async () => {
		const text = (await render(BASE_CV)).join(' ');
		expect(isAscending(indexes(text, ['Summary', 'Experience', 'Previous experience']))).toBe(true);
		expect(isAscending(indexes(text, ['Skills', 'Strengths', 'Languages', 'Education']))).toBe(
			true,
		);
	}, 20000);

	it('omits empty sidebar sections', async () => {
		const cv: CvData = {
			...BASE_CV,
			indicators: { ...BASE_CV.indicators, softSkills: [], languages: [] },
			education: [],
		};
		const text = (await render(cv)).join(' ');
		expect(text).toContain('Skills');
		expect(text).not.toContain('Strengths');
		expect(text).not.toContain('Languages');
		expect(text).not.toContain('Education');
	}, 20000);

	it('wraps a long experience list onto more pages', async () => {
		const positions: Position[] = Array.from({ length: 12 }, (_, i) => ({
			id: `lp${i}`,
			title: `Engineer ${i}`,
			start: `${2000 + i}-01`,
			end: `${2000 + i}-12`,
			duties: Array.from({ length: 4 }, (_, d) => ({
				id: `ld${i}-${d}`,
				text: `Delivered an important thing number ${d} during role ${i}, with plenty of words so the line takes space.`,
			})),
		}));
		const cv: CvData = {
			...BASE_CV,
			experience: [{ id: 'long', name: 'Long Co', positions }],
		};
		const pages = await render(cv);
		expect(pages.length).toBeGreaterThanOrEqual(2);
		// A position title always shares a page with its first duty.
		for (let i = 0; i < 12; i++) {
			const page = pages.find((text) => text.includes(`Engineer ${i} `));
			expect(page, `Engineer ${i}`).toBeDefined();
			expect(page).toMatch(new RegExp(`number 0 during role ${i},`));
		}
	}, 30000);

	it('renders a position with no duties', async () => {
		const cv: CvData = {
			...BASE_CV,
			experience: [
				{
					id: 'bare',
					name: 'Bare Co',
					positions: [{ id: 'bp', title: 'Dutyless Role', start: '2020-01', duties: [] }],
				},
			],
		};
		const text = (await render(cv)).join(' ');
		expect(text).toContain('Bare Co');
		expect(text).toContain('Dutyless Role');
	}, 20000);

	it('renders with the sidebar on the left', async () => {
		const right = (await render(BASE_CV)).join(' ');
		const left = (await render(BASE_CV, { ...APPEARANCE, photoPosition: 'left' })).join(' ');
		expect(left).toContain(SAMPLE_CV.general.name);
		for (const word of ['Skills', 'Experience', 'Education', 'Acme Corp']) {
			expect(left).toContain(word);
		}
		expect(left.length).toBe(right.length);
	}, 30000);

	it('wraps a long URL in the Summary instead of overflowing the column', async () => {
		const url = 'https://example.com/a/very/long/path/that/should/not/overflow/the/column/at/all';
		const cv: CvData = { ...BASE_CV, general: { ...BASE_CV.general, about: `<p>${url}</p>` } };
		const view = buildCvView(cv, APPEARANCE);
		const [page = []] = await renderPdfItems(
			<Document>
				<FancyTemplate view={view} />
			</Document>,
		);
		const pieces = page.filter((item) => item.text.length > 2 && url.includes(item.text));
		expect(new Set(pieces.map((item) => Math.round(item.y))).size).toBeGreaterThan(1);
		expect(pieces.map((item) => item.text).join('')).toContain('example.com');
		// Wrapping must not draw a hyphen glyph inside the URL.
		expect(page.some((item) => item.text.endsWith('/-') || item.text === '-')).toBe(false);
	}, 20000);
});
