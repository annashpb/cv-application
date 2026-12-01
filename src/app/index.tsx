import { AppearanceSection } from '@/components/appearance-section';
import { CvPreview } from '@/components/cv-preview';
import { EducationSection } from '@/components/education-section';
import { ExperienceSection } from '@/components/experience-section';
import { GeneralSection } from '@/components/general-section';
import { IndicatorsSection } from '@/components/indicators-section';
import { PreviousExperienceSection } from '@/components/previous-experience-section';
import { NotificationSnackbar } from '@/shared/molecules/notification-snackbar';

import {
	Description,
	Footer,
	FormColumn,
	Header,
	Main,
	Page,
	PreviewPane,
	Title,
} from './app.styles';
import { APP_DESCRIPTION, APP_TITLE } from './helpers';

export function App() {
	return (
		<Page>
			<Header>
				<Title>{APP_TITLE}</Title>
				<Description>{APP_DESCRIPTION}</Description>
			</Header>
			<Main>
				<FormColumn>
					<GeneralSection />
					<IndicatorsSection />
					<ExperienceSection />
					<PreviousExperienceSection />
					<EducationSection />
					<AppearanceSection />
				</FormColumn>
				<PreviewPane aria-labelledby="preview-title">
					<CvPreview />
				</PreviewPane>
			</Main>
			<Footer>Download and import options will appear here</Footer>
			<NotificationSnackbar />
		</Page>
	);
}
