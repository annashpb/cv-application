import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';

import { useStorageErrorNotification } from '@/hooks/use-storage-error-notification';
import { useNotificationStore } from '@/store';

const AUTO_HIDE_MS = 4000;

export function NotificationSnackbar() {
	useStorageErrorNotification();
	const notification = useNotificationStore((state) => state.notification);
	const close = useNotificationStore((state) => state.close);

	return (
		<Snackbar
			key={notification?.id}
			open={notification !== null}
			autoHideDuration={AUTO_HIDE_MS}
			onClose={(_event, reason) => {
				if (reason !== 'clickaway') close();
			}}
		>
			{notification ? (
				<Alert severity={notification.severity} variant="filled" onClose={close}>
					{notification.message}
				</Alert>
			) : undefined}
		</Snackbar>
	);
}
