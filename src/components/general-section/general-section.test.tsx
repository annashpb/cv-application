import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';

import { createEmptyCv, useCvStore, useNotificationStore } from '@/store';
import { renderWithProviders } from '@/test/render-with-providers';

import { GeneralSection } from '.';

describe('GeneralSection', () => {
	beforeEach(() => {
		useCvStore.setState({ cv: createEmptyCv() });
		useNotificationStore.getState().close();
	});

	it('submitting empty shows required errors and does not save', async () => {
		const user = userEvent.setup();
		renderWithProviders(<GeneralSection />);
		await user.click(screen.getByRole('button', { name: 'Save' }));
		expect(await screen.findByText('Full name is required')).toBeInTheDocument();
		expect(screen.getByText('Job title is required')).toBeInTheDocument();
		expect(screen.getByText('Email is required')).toBeInTheDocument();
		expect(useCvStore.getState().cv.general.name).toBe('');
		expect(useNotificationStore.getState().notification).toBeNull();
	});

	it('valid submit saves to the store, notifies and clears the dirty chip', async () => {
		const user = userEvent.setup();
		renderWithProviders(<GeneralSection />);
		await user.type(screen.getByRole('textbox', { name: /Full name/ }), 'Hanna');
		await user.type(screen.getByRole('textbox', { name: /Job title/ }), 'Developer');
		await user.type(screen.getByRole('textbox', { name: /Email/ }), 'hanna@example.com');
		expect(screen.getByText('Unsaved changes')).toBeInTheDocument();
		await user.click(screen.getByRole('button', { name: 'Save' }));
		await waitFor(() => expect(useCvStore.getState().cv.general.name).toBe('Hanna'));
		expect(useNotificationStore.getState().notification?.message).toBe('General saved');
		await waitFor(() => expect(screen.queryByText('Unsaved changes')).not.toBeInTheDocument());
	});

	it('loads saved values from the store', () => {
		useCvStore.setState({
			cv: { ...createEmptyCv(), general: { ...createEmptyCv().general, name: 'Hanna' } },
		});
		renderWithProviders(<GeneralSection />);
		expect(screen.getByRole('textbox', { name: /Full name/ })).toHaveValue('Hanna');
	});
});
