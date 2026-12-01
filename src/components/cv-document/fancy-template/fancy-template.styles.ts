import { StyleSheet } from '@react-pdf/renderer';

import { PDF_COLORS } from '@/theme/pdf-colors';
import type { Palette } from '@/types';

export const MAIN_WIDTH = '64%';
export const SIDEBAR_WIDTH = '36%';

export function createStyles(palette: Palette, fontFamily: string, emphasisWeight: 500 | 600) {
	return StyleSheet.create({
		page: {
			fontFamily,
			color: PDF_COLORS.text,
			backgroundColor: PDF_COLORS.white,
			paddingTop: '36px',
			paddingBottom: '36px',
		},
		tintLeft: {
			position: 'absolute',
			top: '0px',
			bottom: '0px',
			left: '0px',
			width: SIDEBAR_WIDTH,
			backgroundColor: palette.tint,
		},
		tintRight: {
			position: 'absolute',
			top: '0px',
			bottom: '0px',
			right: '0px',
			width: SIDEBAR_WIDTH,
			backgroundColor: palette.tint,
		},
		columns: { flexDirection: 'row', flexGrow: 1 },
		columnsReversed: { flexDirection: 'row-reverse', flexGrow: 1 },
		main: { width: MAIN_WIDTH, paddingHorizontal: '32px' },
		header: { marginBottom: '14px' },
		name: { fontSize: '28px', fontWeight: 700, color: PDF_COLORS.text, lineHeight: 1.15 },
		jobTitle: {
			fontSize: '13px',
			fontWeight: emphasisWeight,
			color: palette.accent,
			marginTop: '4px',
			marginBottom: '8px',
		},
		section: { marginBottom: '12px' },
		previous: { fontSize: '10px', lineHeight: 1.4, marginBottom: '3px' },
		previousStrong: { fontWeight: emphasisWeight },
		previousDates: { color: PDF_COLORS.muted },
	});
}
