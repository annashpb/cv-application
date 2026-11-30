import { create } from 'zustand';

export type NotificationSeverity = 'success' | 'error';

export interface Notification {
	id: string;
	message: string;
	severity: NotificationSeverity;
}

export interface NotificationStore {
	notification: Notification | null;
	notify: (message: string, severity?: NotificationSeverity) => void;
	close: () => void;
}

export const useNotificationStore = create<NotificationStore>()((set) => ({
	notification: null,
	notify: (message, severity = 'success') =>
		set({ notification: { id: crypto.randomUUID(), message, severity } }),
	close: () => set({ notification: null }),
}));
