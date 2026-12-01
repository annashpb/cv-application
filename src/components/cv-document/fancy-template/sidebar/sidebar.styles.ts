import { StyleSheet } from '@react-pdf/renderer';

import { PDF_COLORS } from '@/theme/pdf-colors';
import type { Palette } from '@/types';

import { SIDEBAR_WIDTH } from '../fancy-template.styles';

export function createStyles(palette: Palette, fontFamily: string, emphasisWeight: 500 | 600) {
	const chip = {
		fontFamily,
		fontSize: '9px',
		lineHeight: 1.3,
		paddingVertical: '2px',
		paddingHorizontal: '6px',
		borderRadius: '3px',
		borderWidth: '1px',
		borderStyle: 'solid',
	} as const;
	return StyleSheet.create({
		sidebar: { width: SIDEBAR_WIDTH, paddingHorizontal: '22px' },
		photo: { marginBottom: '16px' },
		section: { marginBottom: '14px' },
		group: { marginBottom: '8px' },
		groupName: {
			fontFamily,
			fontSize: '10px',
			fontWeight: emphasisWeight,
			color: PDF_COLORS.text,
			marginBottom: '4px',
		},
		chips: { flexDirection: 'row', flexWrap: 'wrap', columnGap: '4px', rowGap: '4px' },
		chip: { ...chip, borderColor: PDF_COLORS.rule, color: PDF_COLORS.text },
		chipHighlighted: {
			...chip,
			borderColor: palette.main,
			backgroundColor: palette.main,
			color: PDF_COLORS.white,
		},
		line: {
			fontFamily,
			fontSize: '10px',
			lineHeight: 1.4,
			color: PDF_COLORS.text,
			marginBottom: '3px',
		},
		school: {
			fontFamily,
			fontSize: '10px',
			fontWeight: emphasisWeight,
			lineHeight: 1.3,
			color: PDF_COLORS.text,
		},
		speciality: { fontFamily, fontSize: '10px', lineHeight: 1.3, color: PDF_COLORS.text },
		dates: { fontFamily, fontSize: '9px', lineHeight: 1.3, color: PDF_COLORS.muted },
		educationItem: { marginBottom: '6px' },
	});
}
