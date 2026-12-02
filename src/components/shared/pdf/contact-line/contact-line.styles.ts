import { StyleSheet } from '@react-pdf/renderer';

import { PDF_COLORS } from '@/theme/pdf-colors';
import type { Palette } from '@/types';

export function createStyles(palette: Palette, fontFamily: string, fontSize: number) {
	const size = `${fontSize}px`;
	return StyleSheet.create({
		line: { fontFamily, fontSize: size, lineHeight: 1.4, color: PDF_COLORS.muted },
		row: { flexDirection: 'row', flexWrap: 'wrap', columnGap: '12px', rowGap: '2px' },
		item: { fontFamily, fontSize: size, lineHeight: 1.4, color: PDF_COLORS.muted },
		link: { color: palette.accent, textDecoration: 'none' },
	});
}
