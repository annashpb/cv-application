import { Document } from 'docx';
import { describe, expect, it } from 'vitest';

import { docxFiles, docxParagraphs, docxPart } from '@/test/docx-text';
import { getPalette } from '@/theme/palettes';
import type { RichNode } from '@/types';

import { richTextToDocx } from './rich-text-to-docx';

function setup(nodes: RichNode[]) {
	let instance = 0;
	const paragraphs = richTextToDocx(nodes, {
		accent: getPalette('indigo').accent,
		orderedReference: 'ordered',
		nextListInstance: () => ++instance,
	});
	return new Document({
		numbering: {
			config: [
				{
					reference: 'ordered',
					levels: [{ level: 0, format: 'decimal', text: '%1.' }],
				},
			],
		},
		sections: [{ children: paragraphs }],
	});
}

const text = (
	value: string,
	extra: Partial<Extract<RichNode, { type: 'text' }>> = {},
): RichNode => ({
	type: 'text',
	text: value,
	...extra,
});

describe('richTextToDocx', () => {
	it('makes one paragraph per paragraph node', async () => {
		const doc = setup([
			{ type: 'paragraph', children: [text('One')] },
			{ type: 'paragraph', children: [text('Two')] },
		]);
		expect(await docxParagraphs(doc)).toEqual(['One', 'Two']);
	});

	it('keeps bold text', async () => {
		const doc = setup([{ type: 'paragraph', children: [text('Loud', { bold: true })] }]);
		expect(await docxParagraphs(doc)).toEqual(['Loud']);
		expect(await docxPart(doc, 'word/document.xml')).toContain('<w:b/>');
	});

	it('gives each ordered list its own numbering instance', async () => {
		const list: RichNode = {
			type: 'list',
			ordered: true,
			items: [[text('a')], [text('b')]],
		};
		const doc = setup([list, list]);
		expect(await docxParagraphs(doc)).toEqual(['a', 'b', 'a', 'b']);
		const xml = await docxPart(doc, 'word/document.xml');
		const ids = new Set(Array.from(xml.matchAll(/<w:numId w:val="(\d+)"/g)).map((m) => m[1]));
		expect(ids.size).toBe(2);
	});

	it('writes links with their href', async () => {
		const doc = setup([
			{ type: 'paragraph', children: [text('site', { href: 'https://example.com/x' })] },
		]);
		expect(await docxParagraphs(doc)).toEqual(['site']);
		const files = await docxFiles(doc);
		expect(Object.keys(files)).toContain('word/_rels/document.xml.rels');
		expect(await docxPart(doc, 'word/_rels/document.xml.rels')).toContain('https://example.com/x');
	});
});
