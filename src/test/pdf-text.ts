import path from 'node:path';

import { pdf } from '@react-pdf/renderer';
import type { ReactElement } from 'react';

import { registerPdfFonts } from '@/theme/fonts';

async function ensureDomParser(): Promise<void> {
	if (typeof globalThis.DOMParser !== 'undefined') return;
	const { JSDOM } = await import('jsdom');
	globalThis.DOMParser = new JSDOM().window.DOMParser;
}

async function toBytes(stream: NodeJS.ReadableStream | Uint8Array): Promise<Uint8Array> {
	if (stream instanceof Uint8Array) return stream;
	const chunks: Buffer[] = [];
	for await (const chunk of stream) chunks.push(Buffer.from(chunk));
	return new Uint8Array(Buffer.concat(chunks));
}

async function renderPdfDocument(element: ReactElement) {
	await ensureDomParser();
	registerPdfFonts(path.resolve('public/fonts'));
	const bytes = await toBytes(await pdf(element as never).toBuffer());
	const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs');
	return getDocument({ data: bytes }).promise;
}

// Renders the element to a PDF and returns the text of each page.
export async function renderPdfText(element: ReactElement): Promise<string[]> {
	const doc = await renderPdfDocument(element);
	const pages: string[] = [];
	for (let i = 1; i <= doc.numPages; i++) {
		const page = await doc.getPage(i);
		const content = await page.getTextContent();
		pages.push(
			content.items
				.map((item) => ('str' in item ? item.str : ''))
				.join(' ')
				.replace(/\s+/g, ' ')
				.trim(),
		);
	}
	return pages;
}

export interface PdfTextItem {
	text: string;
	x: number;
	y: number;
}

// Renders the element to a PDF and returns each page's text items with their position (points, y up).
export async function renderPdfItems(element: ReactElement): Promise<PdfTextItem[][]> {
	const doc = await renderPdfDocument(element);
	const pages: PdfTextItem[][] = [];
	for (let i = 1; i <= doc.numPages; i++) {
		const page = await doc.getPage(i);
		const content = await page.getTextContent();
		pages.push(
			content.items.flatMap((item) =>
				'str' in item && item.str !== ''
					? [{ text: item.str, x: item.transform[4] as number, y: item.transform[5] as number }]
					: [],
			),
		);
	}
	return pages;
}
