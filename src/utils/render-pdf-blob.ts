import type { DocumentProps } from '@react-pdf/renderer';
import { createElement, type ReactElement } from 'react';

import type { Appearance, CvData } from '@/types';

/** Heavy libraries load here, on demand, so the main bundle stays small. */
export async function renderPdfBlob(cv: CvData, appearance: Appearance): Promise<Blob> {
	const [{ pdf }, { CvDocument }, { buildCvView }, { registerPdfFonts }] = await Promise.all([
		import('@react-pdf/renderer'),
		import('@/components/cv-document'),
		import('@/utils/build-cv-view'),
		import('@/theme/fonts'),
	]);
	registerPdfFonts();
	const doc = createElement(CvDocument, {
		view: buildCvView(cv, appearance),
	}) as unknown as ReactElement<DocumentProps>;
	return pdf(doc).toBlob();
}
