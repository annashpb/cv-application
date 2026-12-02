import { Text, View } from '@react-pdf/renderer';
import type { ReactNode } from 'react';

import { PdfPhoto } from '@/components/shared/pdf/photo';
import { SectionTitle } from '@/components/shared/pdf/section-title';
import { PDF_FONTS } from '@/theme/fonts';
import type { CvView } from '@/types';

import { createStyles } from './sidebar.styles';

const PHOTO_SIZE = 96;

export function Sidebar({ view }: Readonly<{ view: CvView }>) {
	const { family, emphasisWeight } = PDF_FONTS.fancy;
	const { palette, header } = view;
	const styles = createStyles(palette, family, emphasisWeight);

	const section = (heading: string, children: ReactNode) => (
		<View style={styles.section}>
			<SectionTitle
				color={palette.main}
				fontFamily={family}
				fontSize={13}
				emphasisWeight={emphasisWeight}
				rule
			>
				{heading}
			</SectionTitle>
			{children}
		</View>
	);

	return (
		<View style={styles.sidebar}>
			{header.photo ? (
				<View style={styles.photo}>
					<PdfPhoto src={header.photo} shape={view.appearance.photoShape} size={PHOTO_SIZE} />
				</View>
			) : null}
			{view.skills.length > 0
				? section(
						'Skills',
						view.skills.map((group, index) => (
							<View key={index} style={styles.group}>
								{group.name ? <Text style={styles.groupName}>{group.name}</Text> : null}
								<View style={styles.chips}>
									{group.items.map((item, i) => (
										<Text key={i} style={item.highlighted ? styles.chipHighlighted : styles.chip}>
											{item.label}
										</Text>
									))}
								</View>
							</View>
						)),
					)
				: null}
			{view.strengths.length > 0
				? section(
						'Strengths',
						<View style={styles.chips}>
							{view.strengths.map((label, index) => (
								<Text key={index} style={styles.chip}>
									{label}
								</Text>
							))}
						</View>,
					)
				: null}
			{view.languages.length > 0
				? section(
						'Languages',
						view.languages.map((language, index) => (
							<Text key={index} style={styles.line}>
								{language.label}
							</Text>
						)),
					)
				: null}
			{view.education.length > 0
				? section(
						'Education',
						view.education.map((entry, index) => (
							<View key={index} style={styles.educationItem} wrap={false}>
								<Text style={styles.school}>{entry.school}</Text>
								<Text style={styles.speciality}>{entry.speciality}</Text>
								<Text style={styles.dates}>{entry.dates}</Text>
							</View>
						)),
					)
				: null}
		</View>
	);
}
