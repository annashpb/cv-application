import { Link, Text, View } from '@react-pdf/renderer';
import { Fragment } from 'react';

import type { CvViewContact, Palette } from '@/types';

import { createStyles } from './contact-line.styles';

interface ContactLineProps {
	contacts: CvViewContact[];
	palette: Palette;
	fontFamily: string;
	fontSize: number;
	separator?: boolean;
}

export function ContactLine({
	contacts,
	palette,
	fontFamily,
	fontSize,
	separator = true,
}: Readonly<ContactLineProps>) {
	if (contacts.length === 0) return null;
	const styles = createStyles(palette, fontFamily, fontSize);

	const renderItem = (contact: CvViewContact) =>
		contact.href ? (
			<Link src={contact.href} style={styles.link}>
				{contact.label}
			</Link>
		) : (
			contact.label
		);

	if (!separator) {
		return (
			<View style={styles.row}>
				{contacts.map((contact, index) => (
					<Text key={index} style={styles.item}>
						{renderItem(contact)}
					</Text>
				))}
			</View>
		);
	}
	return (
		<Text style={styles.line}>
			{contacts.map((contact, index) => (
				<Fragment key={index}>
					{index > 0 ? ' · ' : null}
					{renderItem(contact)}
				</Fragment>
			))}
		</Text>
	);
}
