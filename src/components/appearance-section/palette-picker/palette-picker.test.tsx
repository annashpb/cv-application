import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { getPalette } from '@/theme/palettes';

import { PalettePicker } from './index';

describe('PalettePicker', () => {
	it('shows all ten palettes in one list, without kind headings', () => {
		render(<PalettePicker value="ocean" onChange={vi.fn()} />);
		const group = screen.getByRole('group', { name: 'Colour palette' });
		expect(within(group).getAllByRole('radio')).toHaveLength(10);
		expect(screen.queryByRole('heading')).not.toBeInTheDocument();
		expect(screen.queryByText(/monochromatic|analogous|complementary/i)).not.toBeInTheDocument();
	});

	it('checks the value and reports a change', async () => {
		const onChange = vi.fn();
		render(<PalettePicker value="ocean" onChange={onChange} />);
		expect(screen.getByRole('radio', { name: 'Ocean' })).toBeChecked();
		await userEvent.click(screen.getByRole('radio', { name: 'Teal & Rose' }));
		expect(onChange).toHaveBeenCalledWith('teal-rose');
	});

	it('draws each swatch from the palette tokens', () => {
		render(<PalettePicker value="ocean" onChange={vi.fn()} />);
		const ocean = getPalette('ocean');
		const card = screen.getByRole('radio', { name: 'Ocean' }).closest('label');
		const stripes = within(card as HTMLElement).getAllByTestId('swatch-stripe');
		expect(stripes).toHaveLength(3);
		expect(stripes[0]).toHaveStyle({ backgroundColor: ocean.main });
		expect(stripes[1]).toHaveStyle({ backgroundColor: ocean.accent });
		expect(stripes[2]).toHaveStyle({ backgroundColor: ocean.tint });
	});
});
