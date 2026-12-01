import type { Document } from 'docx';
import { Packer } from 'docx';
import { strFromU8, unzipSync } from 'fflate';

export async function docxFiles(doc: Document): Promise<Record<string, Uint8Array>> {
	const buffer = await Packer.toBuffer(doc);
	return unzipSync(new Uint8Array(buffer));
}

export async function docxPart(doc: Document, path: string): Promise<string> {
	const files = await docxFiles(doc);
	const file = files[path];
	return file ? strFromU8(file) : '';
}

function decodeXml(text: string): string {
	return text
		.replaceAll('&lt;', '<')
		.replaceAll('&gt;', '>')
		.replaceAll('&quot;', '"')
		.replaceAll('&apos;', "'")
		.replaceAll('&amp;', '&');
}

// Text of every non-empty paragraph in word/document.xml.
export async function docxParagraphs(doc: Document): Promise<string[]> {
	const xml = await docxPart(doc, 'word/document.xml');
	const paragraphs = xml.match(/<w:p[ >][\s\S]*?<\/w:p>/g) ?? [];
	return paragraphs
		.map((paragraph) =>
			Array.from(paragraph.matchAll(/<w:t(?: [^>]*)?>([\s\S]*?)<\/w:t>/g))
				.map((match) => decodeXml(match[1] ?? ''))
				.join(''),
		)
		.filter((text) => text.length > 0);
}
