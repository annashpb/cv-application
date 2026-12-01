// @vitest-environment node
import { describe, expect, it } from 'vitest';

import { DEFAULT_APPEARANCE } from '@/store/defaults';
import { SAMPLE_CV, SAMPLE_CV_CYRILLIC } from '@/test/fixtures/sample-cv';
import { renderPdfText } from '@/test/pdf-text';
import type { TemplateId } from '@/types';
import { buildCvView } from '@/utils/build-cv-view';

import { CvDocument } from '.';

describe('CvDocument', () => {
	it.each<TemplateId>(['classic', 'material', 'fancy'])(
		'renders %s to a PDF with the name',
		async (template) => {
			const view = buildCvView(SAMPLE_CV, { ...DEFAULT_APPEARANCE, template });
			const pages = await renderPdfText(<CvDocument view={view} />);
			expect(pages.length).toBeGreaterThanOrEqual(1);
			expect(pages.join(' ')).toContain(SAMPLE_CV.general.name);
		},
		20000,
	);

	it('renders Cyrillic text', async () => {
		const view = buildCvView(SAMPLE_CV_CYRILLIC, DEFAULT_APPEARANCE);
		const pages = await renderPdfText(<CvDocument view={view} />);
		expect(pages.join(' ')).toContain('Ганна Шляхова');
	}, 20000);
});
