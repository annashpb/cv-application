import { Link, Text, View } from '@react-pdf/renderer';
import type { ReactNode } from 'react';

import type { Palette, RichNode } from '@/types';

import { createStyles } from './rich-text.styles';

interface PdfRichTextProps {
	nodes: RichNode[];
	palette: Palette;
	fontFamily: string;
	fontSize: number;
}

type Styles = ReturnType<typeof createStyles>;

function renderInline(node: RichNode, key: number, styles: Styles): ReactNode {
	if (node.type === 'break') return '\n';
	if (node.type === 'text') {
		const style = [
			node.bold ? styles.bold : {},
			node.italic ? styles.italic : {},
			node.href ? styles.link : {},
		];
		if (node.href) {
			return (
				<Link key={key} src={node.href} style={style}>
					{node.text}
				</Link>
			);
		}
		return (
			<Text key={key} style={style}>
				{node.text}
			</Text>
		);
	}
	if (node.type === 'paragraph') {
		return node.children.map((child, i) => renderInline(child, i, styles));
	}
	return null;
}

function renderItemBody(item: RichNode[], styles: Styles): ReactNode[] {
	const out: ReactNode[] = [];
	let inline: ReactNode[] = [];
	const flush = () => {
		if (inline.length === 0) return;
		out.push(
			<Text key={`t${out.length}`} style={styles.itemText}>
				{inline}
			</Text>,
		);
		inline = [];
	};
	item.forEach((child, i) => {
		if (child.type === 'list') {
			flush();
			out.push(renderList(child, out.length, styles, true));
			return;
		}
		if (child.type === 'paragraph' && inline.length > 0) inline.push('\n');
		inline.push(renderInline(child, i, styles));
	});
	flush();
	return out;
}

function renderList(
	node: Extract<RichNode, { type: 'list' }>,
	key: number,
	styles: Styles,
	nested: boolean,
): ReactNode {
	return (
		<View key={key} style={nested ? [styles.list, styles.nested] : styles.list}>
			{node.items.map((item, index) => (
				<View key={index} style={styles.item} wrap={false}>
					<Text style={styles.marker}>{node.ordered ? `${index + 1}.` : '•'}</Text>
					<View style={styles.itemBody}>{renderItemBody(item, styles)}</View>
				</View>
			))}
		</View>
	);
}

export function PdfRichText({ nodes, palette, fontFamily, fontSize }: Readonly<PdfRichTextProps>) {
	if (nodes.length === 0) return null;
	const styles = createStyles(palette, fontFamily, fontSize);
	return (
		<>
			{nodes.map((node, index) => {
				if (node.type === 'list') return renderList(node, index, styles, false);
				return (
					<Text key={index} style={styles.paragraph}>
						{renderInline(node, index, styles)}
					</Text>
				);
			})}
		</>
	);
}
