import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';

import { createEmptyCv, useCvStore, useNotificationStore } from '@/store';
import { renderWithProviders } from '@/test/render-with-providers';
import type { Education } from '@/types';

import { EducationSection } from '.';

function seed(education: Education[]) {
	useCvStore.setState({ cv: { ...createEmptyCv(), education } });
}

describe('EducationSection', () => {
	beforeEach(() => {
		seed([]);
		useNotificationStore.getState().close();
	});

	it('shows an empty state', () => {
		renderWithProviders(<EducationSection />);
		expect(screen.getByText('No education added yet.')).toBeInTheDocument();
	});

	it('adds an education fieldset', async () => {
		const user = userEvent.setup();
		renderWithProviders(<EducationSection />);
		await user.click(screen.getByRole('button', { name: 'Add education' }));
		expect(screen.getByRole('group', { name: 'Education 1' })).toBeInTheDocument();
	});

	it('saves without an end date and loads back', async () => {
		const user = userEvent.setup();
		seed([{ id: 'e1', school: 'KPI', speciality: 'Computer Science', start: '2010-09' }]);
		const { unmount } = renderWithProviders(<EducationSection />);
		const school = screen.getByRole('textbox', { name: /School or university/ });
		await user.clear(school);
		await user.type(school, 'Lviv Polytechnic');
		await user.click(screen.getByRole('button', { name: 'Save' }));
		await waitFor(() =>
			expect(useCvStore.getState().cv.education[0]?.school).toBe('Lviv Polytechnic'),
		);
		expect(useCvStore.getState().cv.education[0]?.end).toBeUndefined();
		expect(useNotificationStore.getState().notification?.message).toBe('Education saved');
		unmount();
		renderWithProviders(<EducationSection />);
		expect(screen.getByRole('textbox', { name: /School or university/ })).toHaveValue(
			'Lviv Polytechnic',
		);
	});

	it('labels the remove button with the item number', () => {
		seed([{ id: 'e1', school: 'KPI', speciality: 'CS', start: '2010-09' }]);
		renderWithProviders(<EducationSection />);
		expect(screen.getByRole('button', { name: 'Remove education 1' })).toBeInTheDocument();
	});

	it('clears a stale end-before-start error when the start date changes', async () => {
		const user = userEvent.setup();
		seed([{ id: 'e1', school: 'KPI', speciality: 'CS', start: '2010-09', end: '2010-01' }]);
		renderWithProviders(<EducationSection />);
		await user.click(screen.getByRole('button', { name: 'Save' }));
		expect(await screen.findByText("End date can't be before the start date")).toBeInTheDocument();

		const group = screen.getByRole('group', { name: 'Education 1' });
		const [startYear] = within(group).getAllByRole('spinbutton', { name: 'Year' });
		await user.click(startYear!);
		await user.keyboard('2009');
		await waitFor(() => {
			expect(screen.queryByText("End date can't be before the start date")).not.toBeInTheDocument();
		});
	});
});
