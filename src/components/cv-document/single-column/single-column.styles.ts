import { StyleSheet } from '@react-pdf/renderer';

import { PDF_COLORS } from '@/theme/pdf-colors';
import type { Palette } from '@/types';

export type SingleColumnVariant = 'classic' | 'material';

export function createStyles(
	palette: Palette,
	variant: SingleColumnVariant,
	fontFamily: string,
	emphasisWeight: 500 | 600,
) {
	const text = { fontFamily, fontSize: '10px', lineHeight: 1.4, color: PDF_COLORS.text };
	return StyleSheet.create({
		page: { padding: '40px', ...text },
		header: { flexDirection: 'row', alignItems: 'center', columnGap: '14px', marginBottom: '14px' },
		headerReverse: {
			flexDirection: 'row-reverse',
			alignItems: 'center',
			columnGap: '14px',
			marginBottom: '14px',
		},
		headerBlock: { flex: 1 },
		name: { ...text, fontSize: '22px', lineHeight: 1.2, fontWeight: 700 },
		jobTitle: { ...text, fontSize: '12px', color: palette.accent, marginBottom: '3px' },
		section: { marginBottom: variant === 'material' ? '16px' : '10px' },
		text,
		skillMain:
			variant === 'classic'
				? { fontWeight: 700 }
				: { color: palette.main, fontWeight: emphasisWeight },
		groupName: { fontWeight: emphasisWeight },
		muted: { ...text, color: PDF_COLORS.muted },
		row: { flexDirection: 'row', justifyContent: 'space-between', columnGap: '8px' },
		rowLeft: { flex: 1 },
		dates: { ...text, color: PDF_COLORS.muted, textAlign: 'right' },
		company: { marginBottom: '6px' },
		companyName: { ...text, fontWeight: emphasisWeight },
		position: { marginTop: '3px' },
		positionTitle: { ...text, fontWeight: emphasisWeight },
		duty: { flexDirection: 'row', marginTop: '1px' },
		bullet: { ...text, width: '10px' },
		dutyText: { ...text, flex: 1 },
		line: { marginBottom: '2px' },
	});
}
