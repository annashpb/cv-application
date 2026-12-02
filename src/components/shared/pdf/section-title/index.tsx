import { Text, View } from '@react-pdf/renderer';

import { styles } from './section-title.styles';

interface SectionTitleProps {
	children: string;
	color: string;
	fontFamily: string;
	fontSize: number;
	emphasisWeight: 500 | 600;
	rule?: boolean;
	uppercase?: boolean;
	letterSpacing?: number;
}

export function SectionTitle({
	children,
	color,
	fontFamily,
	fontSize,
	emphasisWeight,
	rule = false,
	uppercase = false,
	letterSpacing,
}: Readonly<SectionTitleProps>) {
	return (
		<View style={styles.wrapper} minPresenceAhead={40}>
			<Text
				style={{
					color,
					fontFamily,
					fontSize: `${fontSize}px`,
					fontWeight: emphasisWeight,
					textTransform: uppercase ? 'uppercase' : 'none',
					...(letterSpacing === undefined ? {} : { letterSpacing: `${letterSpacing}px` }),
				}}
			>
				{children}
			</Text>
			{rule ? <View style={styles.rule} /> : null}
		</View>
	);
}
