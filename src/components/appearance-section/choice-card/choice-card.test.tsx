import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { ChoiceCard } from './index';

function setup(checked: string, onSelect = vi.fn()) {
	render(
		<>
			<ChoiceCard
				name="template"
				value="classic"
				checked={checked === 'classic'}
				label="Classic"
				caption="Serif, single column"
				onSelect={onSelect}
			>
				<span>thumb</span>
			</ChoiceCard>
			<ChoiceCard
				name="template"
				value="fancy"
				checked={checked === 'fancy'}
				label="Fancy"
				onSelect={onSelect}
			>
				<span>thumb</span>
			</ChoiceCard>
		</>,
	);
	return onSelect;
}

describe('ChoiceCard', () => {
	it('is a radio named after its label', () => {
		setup('classic');

		expect(screen.getByRole('radio', { name: /Classic/ })).toHaveAttribute('name', 'template');
	});

	it('reflects checked', () => {
		setup('classic');

		expect(screen.getByRole('radio', { name: /Classic/ })).toBeChecked();
		expect(screen.getByRole('radio', { name: /Fancy/ })).not.toBeChecked();
	});

	it('calls onSelect with its value', async () => {
		const onSelect = setup('classic');

		await userEvent.click(screen.getByText('Fancy'));

		expect(onSelect).toHaveBeenCalledWith('fancy');
	});
});
