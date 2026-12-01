import { Text, View } from '@react-pdf/renderer';

import type { CvViewCompany, Palette } from '@/types';

import { createStyles } from './timeline.styles';

interface TimelineProps {
	companies: CvViewCompany[];
	palette: Palette;
	fontFamily: string;
	emphasisWeight: 500 | 600;
}

type Position = CvViewCompany['positions'][number];

export function Timeline({
	companies,
	palette,
	fontFamily,
	emphasisWeight,
}: Readonly<TimelineProps>) {
	const styles = createStyles(palette, fontFamily, emphasisWeight);
	const renderDuty = (duty: string, index: number) => (
		<View key={index} style={styles.duty} wrap={false}>
			<Text style={styles.bullet}>•</Text>
			<Text style={styles.dutyText}>{duty}</Text>
		</View>
	);
	// Header, subtitle and first duty stay together so a title is never stranded at a page bottom.
	const renderKept = (position: Position) => {
		const [firstDuty] = position.duties;
		return (
			<View style={position.duties.length > 1 ? styles.positionJoined : styles.position}>
				<View style={position.current ? styles.dotCurrent : styles.dotPast} />
				<View style={styles.positionHeader}>
					<Text style={styles.positionTitle}>{position.title}</Text>
					<Text style={styles.dates}>{position.dates}</Text>
				</View>
				{position.subtitle ? <Text style={styles.subtitle}>{position.subtitle}</Text> : null}
				{firstDuty === undefined ? null : (
					<View style={styles.duties}>{renderDuty(firstDuty, 0)}</View>
				)}
			</View>
		);
	};
	const renderRestDuties = (position: Position) => {
		if (position.duties.length < 2) return null;
		return (
			<View style={styles.position}>
				{position.duties.slice(1).map((duty, index) => renderDuty(duty, index + 1))}
			</View>
		);
	};
	return (
		<>
			{companies.map((company, companyIndex) => {
				const [first, ...rest] = company.positions;
				return (
					<View key={companyIndex} style={styles.company}>
						<View wrap={false}>
							<View style={styles.companyHeader}>
								<Text style={styles.companyName}>
									{company.name}
									{company.location ? (
										<Text style={styles.companyLocation}>{` · ${company.location}`}</Text>
									) : null}
								</Text>
								<Text style={styles.dates}>{company.dates}</Text>
							</View>
							{first ? renderKept(first) : null}
						</View>
						{first ? renderRestDuties(first) : null}
						{rest.map((position, positionIndex) => (
							<View key={positionIndex}>
								<View wrap={false}>{renderKept(position)}</View>
								{renderRestDuties(position)}
							</View>
						))}
					</View>
				);
			})}
		</>
	);
}
