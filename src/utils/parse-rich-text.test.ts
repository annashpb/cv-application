import { describe, expect, it } from 'vitest';

import { parseRichText } from './parse-rich-text';

describe('parseRichText', () => {
	it('returns an empty list for an empty string', () => {
		expect(parseRichText('')).toEqual([]);
	});

	it('parses paragraphs with bold text', () => {
		expect(parseRichText('<p>Hi <strong>there</strong></p>')).toEqual([
			{
				type: 'paragraph',
				children: [
					{ type: 'text', text: 'Hi ' },
					{ type: 'text', text: 'there', bold: true },
				],
			},
		]);
	});

	it('maps b and i to bold and italic, and combines them', () => {
		expect(parseRichText('<p><b>a</b><i><strong>b</strong></i></p>')).toEqual([
			{
				type: 'paragraph',
				children: [
					{ type: 'text', text: 'a', bold: true },
					{ type: 'text', text: 'b', bold: true, italic: true },
				],
			},
		]);
	});

	it('keeps text of unknown tags and drops scripts', () => {
		expect(parseRichText('<p><span>a</span><script>x</script></p>')).toEqual([
			{ type: 'paragraph', children: [{ type: 'text', text: 'a' }] },
		]);
	});

	it('keeps http links and drops javascript: links but keeps their text', () => {
		expect(
			parseRichText('<p><a href="https://e.com">ok</a> <a href="javascript:alert(1)">bad</a></p>'),
		).toEqual([
			{
				type: 'paragraph',
				children: [
					{ type: 'text', text: 'ok', href: 'https://e.com' },
					{ type: 'text', text: ' ' },
					{ type: 'text', text: 'bad' },
				],
			},
		]);
	});

	it('keeps mailto links', () => {
		expect(parseRichText('<p><a href="mailto:a@b.c">mail</a></p>')).toEqual([
			{ type: 'paragraph', children: [{ type: 'text', text: 'mail', href: 'mailto:a@b.c' }] },
		]);
	});

	it('parses ordered and nested lists', () => {
		expect(
			parseRichText('<ol><li><p>one</p><ul><li><p>sub</p></li></ul></li><li>two</li></ol>'),
		).toEqual([
			{
				type: 'list',
				ordered: true,
				items: [
					[
						{ type: 'paragraph', children: [{ type: 'text', text: 'one' }] },
						{
							type: 'list',
							ordered: false,
							items: [[{ type: 'paragraph', children: [{ type: 'text', text: 'sub' }] }]],
						},
					],
					[{ type: 'text', text: 'two' }],
				],
			},
		]);
	});

	it('drops empty paragraphs', () => {
		expect(parseRichText('<p></p><p> </p>')).toEqual([]);
	});

	it('drops paragraphs that hold only breaks or whitespace', () => {
		expect(parseRichText('<p><br></p><p> <br> </p>')).toEqual([]);
	});

	it('drops unsafe link schemes but keeps the text', () => {
		for (const href of ['javascript:alert(1)', 'data:text/html,x', 'vbscript:x']) {
			expect(parseRichText(`<p><a href="${href}">x</a></p>`)).toEqual([
				{ type: 'paragraph', children: [{ type: 'text', text: 'x' }] },
			]);
		}
	});

	it('keeps br as a break node and collapses whitespace', () => {
		expect(parseRichText('<p>a\n   b<br>c</p>')).toEqual([
			{
				type: 'paragraph',
				children: [{ type: 'text', text: 'a b' }, { type: 'break' }, { type: 'text', text: 'c' }],
			},
		]);
	});
});
