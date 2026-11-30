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
				<FormColumn>Form sections will appear here</FormColumn>
				<PreviewPane aria-label="Preview">Preview will appear here</PreviewPane>
			</Main>
			<Footer>Download and import options will appear here</Footer>
			<NotificationSnackbar />
		</Page>
	);
}
