import { StyleSheet } from '@react-pdf/renderer';

import { PDF_COLORS } from '@/theme/pdf-colors';
import type { Palette } from '@/types';

export function createStyles(palette: Palette, fontFamily: string, fontSize: number) {
	const size = `${fontSize}px`;
	return StyleSheet.create({
		paragraph: {
			fontFamily,
			fontSize: size,
			lineHeight: 1.4,
			color: PDF_COLORS.text,
			marginBottom: '4px',
		},
		itemText: {
			fontFamily,
			fontSize: size,
			lineHeight: 1.4,
			color: PDF_COLORS.text,
		},
		list: { marginBottom: '4px' },
		item: { flexDirection: 'row', marginBottom: '2px' },
		marker: {
			fontFamily,
			fontSize: size,
			lineHeight: 1.4,
			color: palette.main,
			width: '16px',
			flexShrink: 0,
		},
		itemBody: { flex: 1 },
		nested: { marginLeft: '6px', marginTop: '2px' },
		bold: { fontWeight: 700 },
		italic: { fontStyle: 'italic' },
		link: { color: palette.accent, textDecoration: 'none' },
	});
}
