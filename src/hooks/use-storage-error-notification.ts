import { useEffect } from 'react';

import { STORAGE_ERROR_EVENT, useNotificationStore } from '@/store';

export const STORAGE_ERROR_MESSAGE =
	"Couldn't save to this browser's storage. Your changes are kept until you close the tab.";

export function useStorageErrorNotification(): void {
	const notify = useNotificationStore((state) => state.notify);
	useEffect(() => {
		const handler = () => notify(STORAGE_ERROR_MESSAGE, 'error');
		window.addEventListener(STORAGE_ERROR_EVENT, handler);
		return () => window.removeEventListener(STORAGE_ERROR_EVENT, handler);
	}, [notify]);
}
