import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';

import { createEmptyCv, useCvStore, useNotificationStore } from '@/store';
import { renderWithProviders } from '@/test/render-with-providers';
import type { Company } from '@/types';

import { ExperienceSection } from '.';

const PRESENT_HINT = 'Still working here? Leave this empty and it will show as “Present”.';

function makeCompany(): Company {
	return {
		id: 'c1',
		name: 'Acme',
		positions: [
			{
				id: 'p1',
				title: 'Developer',
				start: '2020-04',
				duties: [{ id: 'd1', text: 'Built things' }],
			},
			{
				id: 'p2',
				title: 'Lead',
				start: '2025-12',
				duties: [{ id: 'd2', text: 'Led things' }],
			},
		],
	};
}

function seed(experience: Company[]) {
	useCvStore.setState({ cv: { ...createEmptyCv(), experience } });
}

describe('ExperienceSection', () => {
	beforeEach(() => {
		seed([]);
		useNotificationStore.getState().close();
	});

	it('shows an empty state', () => {
		renderWithProviders(<ExperienceSection />);
		expect(screen.getByText('No experience added yet.')).toBeInTheDocument();
	});

	it('adds a company with one position and one duty field', async () => {
		const user = userEvent.setup();
		renderWithProviders(<ExperienceSection />);
		await user.click(screen.getByRole('button', { name: 'Add company' }));
		expect(screen.getByRole('group', { name: 'Company 1' })).toBeInTheDocument();
		expect(screen.getByRole('group', { name: 'Position 1' })).toBeInTheDocument();
		expect(screen.getByRole('textbox', { name: 'Duty or achievement 1' })).toBeInTheDocument();
	});

	it('shows the Present hint only on the newest position with an empty end', () => {
		seed([makeCompany()]);
		renderWithProviders(<ExperienceSection />);
		expect(screen.getAllByText(PRESENT_HINT)).toHaveLength(1);
		const second = screen.getByRole('group', { name: 'Position 2' });
		expect(within(second).getByText(PRESENT_HINT)).toBeInTheDocument();
	});

	it('blocks saving when an older position has no end date', async () => {
		const user = userEvent.setup();
		seed([makeCompany()]);
		renderWithProviders(<ExperienceSection />);
		await user.click(screen.getByRole('button', { name: 'Save' }));
		const first = await screen.findByRole('group', { name: 'Position 1' });
		expect(await within(first).findByText('End date is required')).toBeInTheDocument();
		expect(useCvStore.getState().cv.experience[0]?.positions[0]?.end).toBeUndefined();
		expect(useNotificationStore.getState().notification).toBeNull();
	});

	it('saves companies to the store and loads them back', async () => {
		const user = userEvent.setup();
		seed([
			{
				id: 'c1',
				name: 'Acme',
				positions: [{ id: 'p1', title: 'Developer', start: '2020-04', duties: [] }],
			},
		]);
		const { unmount } = renderWithProviders(<ExperienceSection />);
		const title = screen.getByRole('textbox', { name: /Job title/ });
		await user.clear(title);
		await user.type(title, 'Senior Developer');
		await user.click(screen.getByRole('button', { name: 'Save' }));
		await waitFor(() =>
			expect(useCvStore.getState().cv.experience[0]?.positions[0]?.title).toBe('Senior Developer'),
		);
		expect(useNotificationStore.getState().notification?.message).toBe('Experience saved');
		unmount();
		renderWithProviders(<ExperienceSection />);
		expect(screen.getByRole('textbox', { name: /Job title/ })).toHaveValue('Senior Developer');
	});

	it('labels remove buttons with item numbers', () => {
		seed([makeCompany()]);
		renderWithProviders(<ExperienceSection />);
		expect(screen.getByRole('button', { name: 'Remove company 1' })).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Remove position 1' })).toBeInTheDocument();
		expect(screen.getAllByRole('button', { name: 'Remove duty 1' })).toHaveLength(2);
	});

	it('disables removing the only position', () => {
		const company = makeCompany();
		seed([{ ...company, positions: company.positions.slice(0, 1) }]);
		renderWithProviders(<ExperienceSection />);
		expect(screen.getByRole('button', { name: 'Remove position 1' })).toBeDisabled();
	});

	it('re-checks end dates when a start date changes after a failed save', async () => {
		seed([makeCompany()]);
		const user = userEvent.setup();
		renderWithProviders(<ExperienceSection />);
		await user.click(screen.getByRole('button', { name: 'Save' }));
		expect(await screen.findByText('End date is required')).toBeInTheDocument();

		// Moving position 1's start past position 2's makes position 1 the newest.
		const position1 = screen.getByRole('group', { name: 'Position 1' });
		const [startYear] = within(position1).getAllByRole('spinbutton', { name: 'Year' });
		await user.click(startYear!);
		await user.keyboard('2026');
		await waitFor(() => {
			expect(screen.queryByText('End date is required')).not.toBeInTheDocument();
		});
	});
});

describe('ExperienceSection duties reordering', () => {
	it('moves a duty down and keeps its text', async () => {
		const user = userEvent.setup();
		seed([
			{
				id: 'c1',
				name: 'Acme',
				positions: [
					{
						id: 'p1',
						title: 'Developer',
						start: '2020-04',
						duties: [
							{ id: 'd1', text: 'A' },
							{ id: 'd2', text: 'B' },
						],
					},
				],
			},
		]);
		renderWithProviders(<ExperienceSection />);
		await user.click(screen.getByRole('button', { name: 'Move duty 1 down' }));
		expect(screen.getByRole('textbox', { name: 'Duty or achievement 1' })).toHaveValue('B');
		expect(screen.getByRole('textbox', { name: 'Duty or achievement 2' })).toHaveValue('A');
	});
});
