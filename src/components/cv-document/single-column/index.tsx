import { Page, Text, View } from '@react-pdf/renderer';
import type { ReactNode } from 'react';
import { Fragment } from 'react';

import { ContactLine } from '@/shared/pdf/contact-line';
import { PdfPhoto } from '@/shared/pdf/photo';
import { QuoteBlock } from '@/shared/pdf/quote-block';
import { PdfRichText } from '@/shared/pdf/rich-text';
import { SectionTitle } from '@/shared/pdf/section-title';
import { PDF_FONTS } from '@/theme/fonts';
import { PDF_COLORS } from '@/theme/pdf-colors';
import type { CvView, CvViewCompany, CvViewSkillGroup } from '@/types';

import type { SingleColumnVariant } from './single-column.styles';
import { createStyles } from './single-column.styles';

type Styles = ReturnType<typeof createStyles>;

const BODY_SIZE = 10;

function SkillGroupLine({ group, styles }: Readonly<{ group: CvViewSkillGroup; styles: Styles }>) {
	return (
		<Text style={[styles.text, styles.line]}>
			{group.name ? <Text style={styles.groupName}>{`${group.name}: `}</Text> : null}
			{group.items.map((item, index) => (
				<Fragment key={index}>
					{index > 0 ? ' · ' : null}
					{item.highlighted ? <Text style={styles.skillMain}>{item.label}</Text> : item.label}
				</Fragment>
			))}
		</Text>
	);
}

function CompanyBlock({ company, styles }: Readonly<{ company: CvViewCompany; styles: Styles }>) {
	const [first, ...rest] = company.positions;
	const renderPosition = (position: CvViewCompany['positions'][number]) => (
		<>
			<View style={styles.row}>
				<Text style={[styles.positionTitle, styles.rowLeft]}>{position.title}</Text>
				<Text style={styles.dates}>{position.dates}</Text>
			</View>
			{position.subtitle ? <Text style={styles.muted}>{position.subtitle}</Text> : null}
		</>
	);
	const renderDuty = (duty: string, index: number) => (
		<View key={index} style={styles.duty} wrap={false}>
			<Text style={styles.bullet}>•</Text>
			<Text style={styles.dutyText}>{duty}</Text>
		</View>
	);
	// Header and first duty stay together so a title is never stranded at a page bottom.
	const renderKept = (position: CvViewCompany['positions'][number]) => (
		<>
			{renderPosition(position)}
			{position.duties.slice(0, 1).map(renderDuty)}
		</>
	);
	const renderRestDuties = (position: CvViewCompany['positions'][number]) =>
		position.duties.slice(1).map((duty, index) => renderDuty(duty, index + 1));
	return (
		<View style={styles.company}>
			<View wrap={false}>
				<View style={styles.row}>
					<Text style={[styles.companyName, styles.rowLeft]}>
						{company.name}
						{company.location ? <Text style={styles.muted}>{`, ${company.location}`}</Text> : null}
					</Text>
					<Text style={styles.dates}>{company.dates}</Text>
				</View>
				{first ? <View style={styles.position}>{renderKept(first)}</View> : null}
			</View>
			{first ? renderRestDuties(first) : null}
			{rest.map((position, index) => (
				<View key={index} style={styles.position}>
					<View wrap={false}>{renderKept(position)}</View>
					{renderRestDuties(position)}
				</View>
			))}
		</View>
	);
}

function DatedRow({
	left,
	dates,
	styles,
}: Readonly<{ left: string; dates: string; styles: Styles }>) {
	return (
		<View style={[styles.row, styles.line]} wrap={false}>
			<Text style={[styles.text, styles.rowLeft]}>{left}</Text>
			<Text style={styles.dates}>{dates}</Text>
		</View>
	);
}

export function SingleColumn({
	view,
	variant,
}: Readonly<{ view: CvView; variant: SingleColumnVariant }>) {
	const { palette, appearance, header } = view;
	const font = PDF_FONTS[variant];
	const styles = createStyles(palette, variant, font.family, font.emphasisWeight);
	const isClassic = variant === 'classic';

	const section = (title: string, children: ReactNode) => (
		<View style={styles.section}>
			<SectionTitle
				color={isClassic ? PDF_COLORS.text : palette.main}
				fontFamily={font.family}
				fontSize={isClassic ? 11 : 13}
				emphasisWeight={font.emphasisWeight}
				rule={isClassic}
				uppercase={isClassic}
				letterSpacing={isClassic ? 1 : undefined}
			>
				{title}
			</SectionTitle>
			{children}
		</View>
	);

	const rich = (nodes: typeof view.about) => (
		<PdfRichText nodes={nodes} palette={palette} fontFamily={font.family} fontSize={BODY_SIZE} />
	);

	return (
		<Page size="A4" style={styles.page}>
			<View style={appearance.photoPosition === 'right' ? styles.headerReverse : styles.header}>
				{header.photo ? (
					<PdfPhoto src={header.photo} shape={appearance.photoShape} size={64} />
				) : null}
				<View style={styles.headerBlock}>
					<Text style={styles.name}>{header.name}</Text>
					{header.jobTitle ? <Text style={styles.jobTitle}>{header.jobTitle}</Text> : null}
					<ContactLine
						contacts={header.contacts}
						palette={palette}
						fontFamily={font.family}
						fontSize={BODY_SIZE}
					/>
				</View>
			</View>
			{view.about.length > 0 ? section('Summary', rich(view.about)) : null}
			{view.extra.length > 0 ? (
				<View style={styles.section}>
					<QuoteBlock palette={palette}>{rich(view.extra)}</QuoteBlock>
				</View>
			) : null}
			{view.skills.length > 0
				? section(
						'Skills',
						view.skills.map((group, index) => (
							<SkillGroupLine key={index} group={group} styles={styles} />
						)),
					)
				: null}
			{view.strengths.length > 0
				? section('Strengths', <Text style={styles.text}>{view.strengths.join(' · ')}</Text>)
				: null}
			{view.languages.length > 0
				? section(
						'Languages',
						<Text style={styles.text}>{view.languages.map((l) => l.label).join(' · ')}</Text>,
					)
				: null}
			{view.experience.length > 0
				? section(
						'Experience',
						view.experience.map((company, index) => (
							<CompanyBlock key={index} company={company} styles={styles} />
						)),
					)
				: null}
			{view.previousExperience.length > 0
				? section(
						'Previous experience',
						view.previousExperience.map((job, index) => (
							<DatedRow
								key={index}
								left={`${job.title}, ${job.company}`}
								dates={job.dates}
								styles={styles}
							/>
						)),
					)
				: null}
			{view.education.length > 0
				? section(
						'Education',
						view.education.map((item, index) => (
							<DatedRow
								key={index}
								left={`${item.speciality}, ${item.school}`}
								dates={item.dates}
								styles={styles}
							/>
						)),
					)
				: null}
		</Page>
	);
}
