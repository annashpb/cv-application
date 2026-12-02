import type { IParagraphOptions } from 'docx';
import { ExternalHyperlink, Paragraph, TextRun } from 'docx';

import type { RichNode } from '@/types';

import { toDocxColor } from './units';

export interface RichTextContext {
	accent: string;
	orderedReference: string;
	nextListInstance: () => number;
	// Applied to every paragraph (e.g. the quote block's border and shading).
	paragraph?: IParagraphOptions;
}

function inlineRuns(nodes: RichNode[], ctx: RichTextContext): (TextRun | ExternalHyperlink)[] {
	return nodes.flatMap((node): (TextRun | ExternalHyperlink)[] => {
		if (node.type === 'break') return [new TextRun({ break: 1 })];
		if (node.type === 'text') {
			const marks = { bold: node.bold, italics: node.italic };
			if (node.href) {
				return [
					new ExternalHyperlink({
						link: node.href,
						children: [
							new TextRun({
								text: node.text,
								...marks,
								color: toDocxColor(ctx.accent),
								underline: {},
							}),
						],
					}),
				];
			}
			return [new TextRun({ text: node.text, ...marks })];
		}
		return inlineRuns(node.type === 'paragraph' ? node.children : [], ctx);
	});
}

export function richTextToDocx(nodes: RichNode[], ctx: RichTextContext): Paragraph[] {
	return nodes.flatMap((node): Paragraph[] => {
		if (node.type === 'list') {
			// The quote's paragraph indent would override the list's hanging indent.
			const listParagraph = { ...ctx.paragraph, indent: undefined };
			const instance = node.ordered ? ctx.nextListInstance() : 0;
			return node.items.map(
				(item) =>
					new Paragraph({
						...listParagraph,
						...(node.ordered
							? { numbering: { reference: ctx.orderedReference, level: 0, instance } }
							: { bullet: { level: 0 } }),
						children: inlineRuns(item, ctx),
					}),
			);
		}
		const children = node.type === 'paragraph' ? node.children : [node];
		return [new Paragraph({ ...ctx.paragraph, children: inlineRuns(children, ctx) })];
	});
}
