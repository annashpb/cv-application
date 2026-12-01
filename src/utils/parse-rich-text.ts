import type { RichNode } from '@/types';

import { isSafeHref } from './is-safe-href';

interface Marks {
	bold?: boolean;
	italic?: boolean;
	href?: string;
}

const DROPPED_TAGS = new Set(['script', 'style']);
// DOM `Node.ELEMENT_NODE`, inlined because the `Node` global is missing outside a browser.
const ELEMENT_NODE = 1;

function isElement(node: Node): node is Element {
	return node.nodeType === ELEMENT_NODE;
}

function tagOf(node: Node): string {
	return isElement(node) ? node.tagName.toLowerCase() : '';
}

// Unknown elements are replaced by their children; script/style vanish with their content.
function flatten(nodes: Node[]): Node[] {
	return nodes.flatMap((node) => {
		if (!isElement(node)) return [node];
		const tag = tagOf(node);
		if (DROPPED_TAGS.has(tag)) return [];
		if (['p', 'ul', 'ol', 'strong', 'b', 'em', 'i', 'a', 'br'].includes(tag)) return [node];
		return flatten([...node.childNodes]);
	});
}

function withMarks(node: Element, marks: Marks): Marks {
	const tag = tagOf(node);
	if (tag === 'strong' || tag === 'b') return { ...marks, bold: true };
	if (tag === 'em' || tag === 'i') return { ...marks, italic: true };
	const href = node.getAttribute('href')?.trim();
	if (tag === 'a' && href && isSafeHref(href)) return { ...marks, href };
	return marks;
}

function inline(nodes: Node[], marks: Marks): RichNode[] {
	return flatten(nodes).flatMap((node): RichNode[] => {
		if (!isElement(node)) {
			const text = (node.textContent ?? '').replace(/\s+/g, ' ');
			return text ? [{ type: 'text', text, ...marks }] : [];
		}
		if (tagOf(node) === 'br') return [{ type: 'break' }];
		return inline([...node.childNodes], withMarks(node, marks));
	});
}

function isBlank(children: RichNode[]): boolean {
	return children.every(
		(child) => child.type === 'break' || (child.type === 'text' && child.text.trim() === ''),
	);
}

function list(node: Element): RichNode {
	const items = [...node.children]
		.filter((child) => tagOf(child) === 'li')
		.map((li) => blocks([...li.childNodes], false))
		.filter((item) => item.length > 0);
	return { type: 'list', ordered: tagOf(node) === 'ol', items };
}

// `wrapInline`: stray inline content becomes a paragraph (top level); list items keep it bare.
function blocks(nodes: Node[], wrapInline: boolean): RichNode[] {
	const result: RichNode[] = [];
	let buffer: Node[] = [];

	const flush = () => {
		const children = inline(buffer, {});
		buffer = [];
		if (isBlank(children)) return;
		result.push(...(wrapInline ? [{ type: 'paragraph' as const, children }] : children));
	};

	for (const node of flatten(nodes)) {
		const tag = tagOf(node);
		if (tag === 'p') {
			flush();
			const children = inline([...node.childNodes], {});
			if (!isBlank(children)) result.push({ type: 'paragraph', children });
		} else if (tag === 'ul' || tag === 'ol') {
			flush();
			result.push(list(node as Element));
		} else {
			buffer.push(node);
		}
	}
	flush();
	return result;
}

export function parseRichText(html: string): RichNode[] {
	if (!html.trim()) return [];
	const doc = new DOMParser().parseFromString(html, 'text/html');
	return blocks([...doc.body.childNodes], true);
}
