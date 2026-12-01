import { View } from '@react-pdf/renderer';
import type { ReactNode } from 'react';

import type { Palette } from '@/types';

import { createStyles } from './quote-block.styles';

interface QuoteBlockProps {
	palette: Palette;
	children: ReactNode;
}

export function QuoteBlock({ palette, children }: Readonly<QuoteBlockProps>) {
	const styles = createStyles(palette);
	return <View style={styles.block}>{children}</View>;
}
