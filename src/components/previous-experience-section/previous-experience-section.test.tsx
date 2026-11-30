import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';

import { createEmptyCv, useCvStore, useNotificationStore } from '@/store';
import { renderWithProviders } from '@/test/render-with-providers';
import type { PreviousJob } from '@/types';

import { PreviousExperienceSection } from '.';

const job: PreviousJob = {
	id: 'j1',
	company: 'Acme',
	title: 'Developer',
	start: '2019-01',
	end: '2020-02',
};

function seed(previousExperience: PreviousJob[]) {
	useCvStore.setState({ cv: { ...createEmptyCv(), previousExperience } });
}

describe('PreviousExperienceSection', () => {
	beforeEach(() => {
		seed([]);
		useNotificationStore.getState().close();
	});

	it('shows an empty state', () => {
		renderWithProviders(<PreviousExperienceSection />);
		expect(screen.getByText('No previous experience added yet.')).toBeInTheDocument();
	});

	it('adds a previous job fieldset', async () => {
		const user = userEvent.setup();
		renderWithProviders(<PreviousExperienceSection />);
		await user.click(screen.getByRole('button', { name: 'Add previous job' }));
		expect(screen.getByRole('group', { name: 'Previous job 1' })).toBeInTheDocument();
	});

	it('saves and loads back', async () => {
		const user = userEvent.setup();
		seed([job]);
		const { unmount } = renderWithProviders(<PreviousExperienceSection />);
		const company = screen.getByRole('textbox', { name: /Company/ });
		await user.clear(company);
		await user.type(company, 'Beta');
		await user.click(screen.getByRole('button', { name: 'Save' }));
		await waitFor(() =>
			expect(useCvStore.getState().cv.previousExperience[0]?.company).toBe('Beta'),
		);
		expect(useNotificationStore.getState().notification?.message).toBe('Previous experience saved');
		unmount();
		renderWithProviders(<PreviousExperienceSection />);
		expect(screen.getByRole('textbox', { name: /Company/ })).toHaveValue('Beta');
	});

	it('blocks saving without an end date', async () => {
		const user = userEvent.setup();
		seed([{ ...job, end: '' as PreviousJob['end'] }]);
		renderWithProviders(<PreviousExperienceSection />);
		await user.click(screen.getByRole('button', { name: 'Save' }));
		expect(await screen.findByText('End date is required')).toBeInTheDocument();
		expect(useCvStore.getState().cv.previousExperience[0]?.end).toBe('');
		expect(useNotificationStore.getState().notification).toBeNull();
	});

	it('labels the remove button with the item number', () => {
		seed([job]);
		renderWithProviders(<PreviousExperienceSection />);
		expect(screen.getByRole('button', { name: 'Remove previous job 1' })).toBeInTheDocument();
	});

	it('clears a stale end-before-start error when the start changes', async () => {
		const user = userEvent.setup();
		seed([{ ...job, start: '2021-05', end: '2021-01' }]);
		renderWithProviders(<PreviousExperienceSection />);
		await user.click(screen.getByRole('button', { name: 'Save' }));
		expect(await screen.findByText("End date can't be before the start date")).toBeInTheDocument();
		const [startYear] = screen.getAllByRole('spinbutton', { name: 'Year' });
		await user.click(startYear!);
		await user.keyboard('2020');
		await waitFor(() => {
			expect(screen.queryByText("End date can't be before the start date")).not.toBeInTheDocument();
		});
	});
});
