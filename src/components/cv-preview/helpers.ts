import type { DocumentProps } from '@react-pdf/renderer';
import { createElement, type ReactElement } from 'react';

import type { Appearance, CvData } from '@/types';

export const PREVIEW_DEBOUNCE_MS = 500;

export const PREVIEW_COPY = {
	title: 'Preview',
	empty: 'Add your name in General to see your CV here.',
	linkLabel: 'Open the full PDF in a new tab',
	loading: 'Updating preview…',
	error: "Couldn't build the preview. Your data is safe; try changing something or reload.",
} as const;

export function formatPageCounter(pageCount: number): string {
	return `Page 1 of ${pageCount}`;
}

export function hasPreviewContent(cv: CvData): boolean {
	return cv.general.name.trim().length > 0;
}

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

/**
 * Draws page 1 of the PDF onto the canvas at the given CSS width.
 * Aborting the signal cancels the render; the promise then rejects.
 */
export async function drawFirstPage(
	blob: Blob,
	canvas: HTMLCanvasElement,
	cssWidth: number,
	signal: AbortSignal,
): Promise<{ pageCount: number }> {
	const [pdfjs, { default: workerUrl }] = await Promise.all([
		import('pdfjs-dist'),
		import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
	]);
	pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
	const data = new Uint8Array(await blob.arrayBuffer());
	signal.throwIfAborted();
	const task = pdfjs.getDocument({ data });
	try {
		const doc = await task.promise;
		const page = await doc.getPage(1);
		// Never touch the canvas once a newer draw has taken over.
		signal.throwIfAborted();
		const base = page.getViewport({ scale: 1 });
		const ratio = window.devicePixelRatio || 1;
		const viewport = page.getViewport({ scale: (cssWidth / base.width) * ratio });
		canvas.width = Math.floor(viewport.width);
		canvas.height = Math.floor(viewport.height);
		const canvasContext = canvas.getContext('2d');
		if (!canvasContext) throw new Error('Canvas is not supported');
		const renderTask = page.render({ canvas, canvasContext, viewport });
		const cancel = () => renderTask.cancel();
		signal.addEventListener('abort', cancel);
		try {
			await renderTask.promise;
		} finally {
			signal.removeEventListener('abort', cancel);
		}
		return { pageCount: doc.numPages };
	} finally {
		await task.destroy();
	}
}
