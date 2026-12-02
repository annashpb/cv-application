import { StyleSheet } from '@react-pdf/renderer';

import type { Palette } from '@/types';

export function createStyles(palette: Palette) {
	return StyleSheet.create({
		block: {
			borderLeftWidth: '3px',
			borderLeftColor: palette.main,
			borderLeftStyle: 'solid',
			backgroundColor: palette.tint,
			padding: '8px 12px',
			marginBottom: '8px',
		},
	});
}
