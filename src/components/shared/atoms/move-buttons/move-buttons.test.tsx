import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { renderWithProviders } from '@/test/render-with-providers';

import { MoveButtons } from '.';

describe('MoveButtons', () => {
	it('disables up on the first and down on the last item', () => {
		const { unmount } = renderWithProviders(
			<MoveButtons index={0} count={3} itemLabel="skill" onMove={vi.fn()} />,
		);
		expect(screen.getByRole('button', { name: 'Move skill 1 up' })).toBeDisabled();
		expect(screen.getByRole('button', { name: 'Move skill 1 down' })).toBeEnabled();
		unmount();
		renderWithProviders(<MoveButtons index={2} count={3} itemLabel="skill" onMove={vi.fn()} />);
		expect(screen.getByRole('button', { name: 'Move skill 3 down' })).toBeDisabled();
		expect(screen.getByRole('button', { name: 'Move skill 3 up' })).toBeEnabled();
	});

	it('calls onMove with from and to', async () => {
		const user = userEvent.setup();
		const onMove = vi.fn();
		renderWithProviders(<MoveButtons index={1} count={3} itemLabel="skill" onMove={onMove} />);
		await user.click(screen.getByRole('button', { name: 'Move skill 2 down' }));
		expect(onMove).toHaveBeenCalledWith(1, 2);
		await user.click(screen.getByRole('button', { name: 'Move skill 2 up' }));
		expect(onMove).toHaveBeenCalledWith(1, 0);
	});

	it('renders nothing for a single item', () => {
		renderWithProviders(<MoveButtons index={0} count={1} itemLabel="skill" onMove={vi.fn()} />);
		expect(screen.queryByRole('button')).not.toBeInTheDocument();
	});
});
