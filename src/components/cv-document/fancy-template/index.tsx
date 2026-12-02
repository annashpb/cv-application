import { Page, Text, View } from '@react-pdf/renderer';

import { ContactLine } from '@/components/shared/pdf/contact-line';
import { QuoteBlock } from '@/components/shared/pdf/quote-block';
import { PdfRichText } from '@/components/shared/pdf/rich-text';
import { SectionTitle } from '@/components/shared/pdf/section-title';
import { PDF_FONTS } from '@/theme/fonts';
import type { CvView } from '@/types';

import { createStyles } from './fancy-template.styles';
import { Sidebar } from './sidebar';
import { Timeline } from './timeline';

const BODY_SIZE = 10;

export function FancyTemplate({ view }: Readonly<{ view: CvView }>) {
	const { family, emphasisWeight } = PDF_FONTS.fancy;
	const { palette, header } = view;
	const styles = createStyles(palette, family, emphasisWeight);
	const sidebarOnLeft = view.appearance.photoPosition === 'left';

	const title = (text: string) => (
		<SectionTitle
			color={palette.main}
			fontFamily={family}
			fontSize={13}
			emphasisWeight={emphasisWeight}
			rule
		>
			{text}
		</SectionTitle>
	);

	return (
		<Page size="A4" style={styles.page}>
			<View fixed style={sidebarOnLeft ? styles.tintLeft : styles.tintRight} />
			<View style={sidebarOnLeft ? styles.columnsReversed : styles.columns}>
				<View style={styles.main}>
					<View style={styles.header}>
						<Text style={styles.name}>{header.name}</Text>
						{header.jobTitle ? <Text style={styles.jobTitle}>{header.jobTitle}</Text> : null}
						<ContactLine
							contacts={header.contacts}
							palette={palette}
							fontFamily={family}
							fontSize={BODY_SIZE}
							separator={false}
						/>
					</View>
					{view.about.length > 0 ? (
						<View style={styles.section}>
							{title('Summary')}
							<PdfRichText
								nodes={view.about}
								palette={palette}
								fontFamily={family}
								fontSize={BODY_SIZE}
							/>
						</View>
					) : null}
					{view.extra.length > 0 ? (
						<QuoteBlock palette={palette}>
							<PdfRichText
								nodes={view.extra}
								palette={palette}
								fontFamily={family}
								fontSize={BODY_SIZE}
							/>
						</QuoteBlock>
					) : null}
					{view.experience.length > 0 ? (
						<View style={styles.section}>
							{title('Experience')}
							<Timeline
								companies={view.experience}
								palette={palette}
								fontFamily={family}
								emphasisWeight={emphasisWeight}
							/>
						</View>
					) : null}
					{view.previousExperience.length > 0 ? (
						<View style={styles.section}>
							{title('Previous experience')}
							{view.previousExperience.map((job, index) => (
								<Text key={index} style={styles.previous} wrap={false}>
									<Text style={styles.previousStrong}>{job.company}</Text>
									{` · ${job.title} · `}
									<Text style={styles.previousDates}>{job.dates}</Text>
								</Text>
							))}
						</View>
					) : null}
				</View>
				<Sidebar view={view} />
			</View>
		</Page>
	);
}
