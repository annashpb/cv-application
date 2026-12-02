import { StyleSheet } from '@react-pdf/renderer';

import { PDF_COLORS } from '@/theme/pdf-colors';

export const styles = StyleSheet.create({
	wrapper: { marginBottom: '6px' },
	rule: {
		borderBottomWidth: '1px',
		borderBottomColor: PDF_COLORS.rule,
		borderBottomStyle: 'solid',
		marginTop: '3px',
	},
});
