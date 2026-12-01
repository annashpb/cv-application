// @vitest-environment node
import { Document, Page, Text } from '@react-pdf/renderer';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';

import { renderPdfText } from '@/test/pdf-text';
import { getPalette } from '@/theme/palettes';
import type { PhotoShape, RichNode } from '@/types';

import { ContactLine } from './contact-line';
import { PdfPhoto } from './photo';
import { QuoteBlock } from './quote-block';
import { PdfRichText } from './rich-text';
import { SectionTitle } from './section-title';

const palette = getPalette('indigo');
// 1x1 JPEG
const JPEG =
	'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAABAAEDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDzuiiivBP1k//Z';

function page(children: ReactNode) {
	return (
		<Document>
			<Page size="A4">{children}</Page>
		</Document>
	);
}

function rich(nodes: RichNode[]) {
	return page(
		<>
			<PdfRichText nodes={nodes} palette={palette} fontFamily="Inter" fontSize={10} />
			<Text>end marker</Text>
		</>,
	);
}

describe('shared PDF pieces', () => {
	it('renders paragraphs, bold, links and list items as text', async () => {
		const nodes: RichNode[] = [
			{
				type: 'paragraph',
				children: [
					{ type: 'text', text: 'Hi there' },
					{ type: 'break' },
					{ type: 'text', text: 'bold', bold: true },
					{ type: 'text', text: 'italic', italic: true },
					{ type: 'text', text: 'my link', href: 'https://example.com' },
				],
			},
			{ type: 'list', ordered: false, items: [[{ type: 'text', text: 'item one' }]] },
		];
		const text = (await renderPdfText(rich(nodes))).join(' ');
		expect(text).toContain('Hi there');
		expect(text).toContain('•');
		expect(text).toContain('item one');
		expect(text).toContain('my link');
	}, 20000);

	it('separates paragraphs inside a list item', async () => {
		const nodes: RichNode[] = [
			{
				type: 'list',
				ordered: false,
				items: [
					[
						{ type: 'paragraph', children: [{ type: 'text', text: 'Alpha' }] },
						{ type: 'paragraph', children: [{ type: 'text', text: 'Bravo' }] },
					],
				],
			},
		];
		const text = (await renderPdfText(rich(nodes))).join(' ');
		expect(text).not.toContain('AlphaBravo');
		expect(text).toMatch(/Alpha\s+Bravo/);
	}, 20000);

	it('numbers ordered lists', async () => {
		const nodes: RichNode[] = [
			{
				type: 'list',
				ordered: true,
				items: [[{ type: 'text', text: 'first' }], [{ type: 'text', text: 'second' }]],
			},
		];
		const text = (await renderPdfText(rich(nodes))).join(' ');
		expect(text).toContain('1.');
		expect(text).toContain('2.');
	}, 20000);

	it('renders nothing for empty nodes', async () => {
		const text = (await renderPdfText(rich([]))).join(' ');
		expect(text).toBe('end marker');
	}, 20000);

	it('renders contacts with separators', async () => {
		const text = (
			await renderPdfText(
				page(
					<ContactLine
						palette={palette}
						fontFamily="Inter"
						fontSize={10}
						contacts={[
							{ label: 'a@b.c', href: 'mailto:a@b.c' },
							{ label: '+380' },
							{ label: 'linkedin.com/in/x', href: 'https://linkedin.com/in/x' },
						]}
					/>,
				),
			)
		).join(' ');
		expect(text).toContain('a@b.c · +380 · linkedin.com/in/x');
	}, 20000);

	it('renders a quote block and a section title', async () => {
		const text = (
			await renderPdfText(
				page(
					<>
						<SectionTitle
							color="#000000"
							fontFamily="Inter"
							fontSize={12}
							emphasisWeight={600}
							rule
							uppercase
						>
							Summary
						</SectionTitle>
						<QuoteBlock palette={palette}>
							<Text>Quoted</Text>
						</QuoteBlock>
					</>,
				),
			)
		).join(' ');
		expect(text).toContain('SUMMARY');
		expect(text).toContain('Quoted');
	}, 20000);

	it.each<PhotoShape>(['circle', 'rounded', 'square'])(
		'renders a %s photo without crashing',
		async (shape) => {
			const text = await renderPdfText(
				page(
					<>
						<PdfPhoto src={JPEG} shape={shape} size={80} />
						<Text>after photo</Text>
					</>,
				),
			);
			expect(text.join(' ')).toContain('after photo');
		},
		20000,
	);
});
