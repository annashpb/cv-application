import { AppearanceSection } from '@/components/appearance-section';
import { CvPreview } from '@/components/cv-preview';
import { EducationSection } from '@/components/education-section';
import { ExperienceSection } from '@/components/experience-section';
import { ExportActions } from '@/components/export-actions';
import { GeneralSection } from '@/components/general-section';
import { ImportAction } from '@/components/import-action';
import { IndicatorsSection } from '@/components/indicators-section';
import { PreviousExperienceSection } from '@/components/previous-experience-section';
import { NotificationSnackbar } from '@/components/shared/molecules/notification-snackbar';
import { useCvStore } from '@/store';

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
	const revision = useCvStore((s) => s.revision);
	return (
		<Page>
			<Header>
				<Title>{APP_TITLE}</Title>
				<Description>{APP_DESCRIPTION}</Description>
				<ImportAction />
			</Header>
			<Main>
				<FormColumn>
					<GeneralSection key={`general-${revision}`} />
					<IndicatorsSection key={`indicators-${revision}`} />
					<ExperienceSection key={`experience-${revision}`} />
					<PreviousExperienceSection key={`previous-experience-${revision}`} />
					<EducationSection key={`education-${revision}`} />
					<AppearanceSection />
				</FormColumn>
				<PreviewPane aria-labelledby="preview-title">
					<CvPreview />
				</PreviewPane>
			</Main>
			<Footer>
				<ExportActions />
			</Footer>
			<NotificationSnackbar />
		</Page>
	);
}
