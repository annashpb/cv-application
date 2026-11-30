import { act, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { STORAGE_ERROR_EVENT } from '@/store';
import { renderWithProviders } from '@/test/render-with-providers';

import { NotificationSnackbar } from '.';

describe('NotificationSnackbar', () => {
	it('shows an error alert when cv-storage-error fires', async () => {
		renderWithProviders(<NotificationSnackbar />);
		act(() => {
			window.dispatchEvent(new CustomEvent(STORAGE_ERROR_EVENT));
		});
		expect(await screen.findByRole('alert')).toHaveTextContent(
			"Couldn't save to this browser's storage",
		);
	});
});
