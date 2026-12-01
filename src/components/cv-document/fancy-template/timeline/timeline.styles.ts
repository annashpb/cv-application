import { StyleSheet } from '@react-pdf/renderer';

import { PDF_COLORS } from '@/theme/pdf-colors';
import type { Palette } from '@/types';

const DOT = 9;
const INDENT = 16;

export function createStyles(palette: Palette, fontFamily: string, emphasisWeight: 500 | 600) {
	const dot = {
		position: 'absolute',
		left: `${-(INDENT + 0.5 + DOT / 2)}px`,
		top: '2px',
		width: `${DOT}px`,
		height: `${DOT}px`,
		borderRadius: `${DOT}px`,
		borderColor: palette.main,
		borderStyle: 'solid',
	} as const;
	return StyleSheet.create({
		company: { marginBottom: '10px' },
		companyHeader: {
			flexDirection: 'row',
			justifyContent: 'space-between',
			alignItems: 'baseline',
			marginBottom: '6px',
		},
		companyName: {
			fontFamily,
			fontSize: '11px',
			fontWeight: 700,
			color: PDF_COLORS.text,
		},
		companyLocation: { fontWeight: 400, color: PDF_COLORS.muted },
		dates: { fontFamily, fontSize: '9px', color: PDF_COLORS.muted },
		position: {
			marginLeft: '4px',
			paddingLeft: `${INDENT}px`,
			paddingBottom: '8px',
			borderLeftWidth: '1px',
			borderLeftColor: palette.main,
			borderLeftStyle: 'solid',
		},
		positionJoined: {
			marginLeft: '4px',
			paddingLeft: `${INDENT}px`,
			borderLeftWidth: '1px',
			borderLeftColor: palette.main,
			borderLeftStyle: 'solid',
		},
		dotCurrent: { ...dot, borderWidth: '2px', backgroundColor: palette.main },
		dotPast: { ...dot, borderWidth: '2px', backgroundColor: PDF_COLORS.white },
		positionHeader: {
			flexDirection: 'row',
			justifyContent: 'space-between',
			alignItems: 'baseline',
		},
		positionTitle: {
			fontFamily,
			fontSize: '10px',
			fontWeight: emphasisWeight,
			color: PDF_COLORS.text,
			flexShrink: 1,
		},
		subtitle: {
			fontFamily,
			fontSize: '9px',
			lineHeight: 1.3,
			color: PDF_COLORS.muted,
			marginTop: '1px',
		},
		duties: { marginTop: '3px' },
		duty: { flexDirection: 'row', marginBottom: '2px' },
		bullet: { fontFamily, fontSize: '10px', lineHeight: 1.4, color: palette.main, width: '10px' },
		dutyText: {
			fontFamily,
			fontSize: '10px',
			lineHeight: 1.4,
			color: PDF_COLORS.text,
			flex: 1,
		},
	});
}
