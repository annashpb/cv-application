import { describe, expect, it } from 'vitest';

import { useNotificationStore } from './use-notification-store';

describe('useNotificationStore', () => {
	it('notify sets a success notification by default; close clears it', () => {
		useNotificationStore.getState().notify('General saved');
		expect(useNotificationStore.getState().notification).toMatchObject({
			message: 'General saved',
			severity: 'success',
		});
		useNotificationStore.getState().close();
		expect(useNotificationStore.getState().notification).toBeNull();
	});
});
