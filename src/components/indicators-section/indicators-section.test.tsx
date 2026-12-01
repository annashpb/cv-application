import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';

import { createEmptyCv, useCvStore, useNotificationStore } from '@/store';
import { renderWithProviders } from '@/test/render-with-providers';
import type { Indicators } from '@/types';

import { IndicatorsSection } from '.';

function seed(patch: Partial<Indicators>) {
	const cv = createEmptyCv();
	useCvStore.setState({ cv: { ...cv, indicators: { ...cv.indicators, ...patch } } });
}

describe('IndicatorsSection', () => {
	beforeEach(() => {
		seed({});
		useNotificationStore.getState().close();
	});

	it('shows empty states for skills, strengths and languages', () => {
		renderWithProviders(<IndicatorsSection />);
		expect(screen.getByRole('group', { name: 'Technical skills' })).toBeInTheDocument();
		expect(screen.getByRole('group', { name: 'Strengths' })).toBeInTheDocument();
		expect(screen.getByRole('group', { name: 'Languages' })).toBeInTheDocument();
		expect(screen.getByText('No skills added yet.')).toBeInTheDocument();
		expect(screen.getByText('No strengths added yet.')).toBeInTheDocument();
		expect(screen.getByText('No languages added yet.')).toBeInTheDocument();
	});

	it('adds, highlights and saves a skill, then loads it back', async () => {
		const user = userEvent.setup();
		const { unmount } = renderWithProviders(<IndicatorsSection />);
		await user.click(screen.getByRole('button', { name: 'Add skill' }));
		await user.type(screen.getByRole('textbox', { name: 'Skill 1' }), 'React');
		await user.click(screen.getByRole('checkbox', { name: 'Highlight skill 1' }));
		await user.click(screen.getByRole('button', { name: 'Save' }));

		await waitFor(() =>
			expect(useNotificationStore.getState().notification?.message).toBe('Indicators saved'),
		);
		expect(useCvStore.getState().cv.indicators.technicalSkills[0]).toMatchObject({
			label: 'React',
			highlighted: true,
		});

		unmount();
		renderWithProviders(<IndicatorsSection />);
		expect(screen.getByRole('textbox', { name: 'Skill 1' })).toHaveValue('React');
		expect(screen.getByRole('checkbox', { name: 'Highlight skill 1' })).toBeChecked();
	});

	it('moves a skill up with its highlight', async () => {
		seed({
			technicalSkills: [
				{ id: 'a', label: 'A', highlighted: true },
				{ id: 'b', label: 'B', highlighted: false },
			],
		});
		const user = userEvent.setup();
		renderWithProviders(<IndicatorsSection />);
		await user.click(screen.getByRole('button', { name: 'Move skill 2 up' }));
		expect(screen.getByRole('textbox', { name: 'Skill 1' })).toHaveValue('B');
		expect(screen.getByRole('checkbox', { name: 'Highlight skill 1' })).not.toBeChecked();
		expect(screen.getByRole('textbox', { name: 'Skill 2' })).toHaveValue('A');
		expect(screen.getByRole('checkbox', { name: 'Highlight skill 2' })).toBeChecked();
	});

	it('switching to groups and back keeps the plain list', async () => {
		seed({ technicalSkills: [{ id: 'a', label: 'React', highlighted: false }] });
		const user = userEvent.setup();
		renderWithProviders(<IndicatorsSection />);
		await user.click(screen.getByRole('radio', { name: 'Groups' }));
		expect(screen.getByText('No groups added yet.')).toBeInTheDocument();
		await user.click(screen.getByRole('radio', { name: 'One list' }));
		expect(screen.getByRole('textbox', { name: 'Skill 1' })).toHaveValue('React');
	});

	it('saves in plain mode while a group is unfinished', async () => {
		seed({ technicalGroups: [{ id: 'g', name: '', skills: [] }] });
		const user = userEvent.setup();
		renderWithProviders(<IndicatorsSection />);
		await user.click(screen.getByRole('button', { name: 'Save' }));
		await waitFor(() =>
			expect(useNotificationStore.getState().notification?.message).toBe('Indicators saved'),
		);
	});

	it('saves a language typed outside the list', async () => {
		const user = userEvent.setup();
		renderWithProviders(<IndicatorsSection />);
		await user.click(screen.getByRole('button', { name: 'Add language' }));
		await user.type(screen.getByRole('combobox', { name: 'Language 1' }), 'Klingon');
		await user.click(screen.getByRole('combobox', { name: 'Level' }));
		await user.click(await screen.findByRole('option', { name: 'B1 · Intermediate' }));
		await user.click(screen.getByRole('button', { name: 'Save' }));
		await waitFor(() =>
			expect(useNotificationStore.getState().notification?.message).toBe('Indicators saved'),
		);
		expect(useCvStore.getState().cv.indicators.languages[0]).toMatchObject({
			language: 'Klingon',
			level: 'B1',
		});
	});

	it('blocks saving a language without a level', async () => {
		const user = userEvent.setup();
		renderWithProviders(<IndicatorsSection />);
		await user.click(screen.getByRole('button', { name: 'Add language' }));
		await user.type(screen.getByRole('combobox', { name: 'Language 1' }), 'English');
		await user.click(screen.getByRole('button', { name: 'Save' }));
		expect(await screen.findByText('Level is required')).toBeInTheDocument();
		expect(useCvStore.getState().cv.indicators.languages).toEqual([]);
	});

	it('restores grouped mode after reload', () => {
		seed({
			technicalMode: 'grouped',
			technicalGroups: [
				{ id: 'g', name: 'Web', skills: [{ id: 's', label: 'TS', highlighted: false }] },
			],
		});
		renderWithProviders(<IndicatorsSection />);
		expect(screen.getByRole('radio', { name: 'Groups' })).toBeChecked();
		expect(screen.getByRole('group', { name: 'Group 1' })).toBeInTheDocument();
		expect(screen.getByRole('textbox', { name: 'Group name' })).toHaveValue('Web');
	});

	it('keeps list items only inside lists in grouped mode', () => {
		seed({
			technicalMode: 'grouped',
			technicalGroups: [
				{ id: 'g', name: 'Web', skills: [{ id: 's', label: 'TS', highlighted: false }] },
			],
		});
		const { container } = renderWithProviders(<IndicatorsSection />);
		const orphans = [...container.querySelectorAll('li')].filter(
			(li) => !li.parentElement?.matches('ul, ol'),
		);
		expect(orphans).toEqual([]);
	});
});
