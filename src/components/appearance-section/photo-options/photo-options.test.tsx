import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { PhotoOptions } from './index';

const HINT = 'No photo yet. Add one in General.';

function setup(hasPhoto: boolean) {
	const onChange = vi.fn();
	const view = render(
		<PhotoOptions shape="circle" position="right" hasPhoto={hasPhoto} onChange={onChange} />,
	);
	return { onChange, ...view };
}

describe('PhotoOptions', () => {
	it('reports a shape change as a patch', async () => {
		const { onChange } = setup(true);
		await userEvent.click(screen.getByRole('radio', { name: 'Square' }));
		expect(onChange).toHaveBeenCalledWith({ photoShape: 'square' });
	});

	it('reports a position change as a patch', async () => {
		const { onChange } = setup(true);
		await userEvent.click(screen.getByRole('radio', { name: 'Left' }));
		expect(onChange).toHaveBeenCalledWith({ photoPosition: 'left' });
	});

	it('shows the hint only without a photo', () => {
		const { unmount } = setup(false);
		expect(screen.getByText(HINT)).toBeTruthy();
		unmount();
		setup(true);
		expect(screen.queryByText(HINT)).toBeNull();
	});

	it('names the groups and ties the helper text', () => {
		setup(true);
		expect(screen.getByRole('radiogroup', { name: 'Shape' })).toBeTruthy();
		const position = screen.getByRole('radiogroup', { name: 'Position' });
		expect(position.getAttribute('aria-describedby')).toBeTruthy();
		expect(screen.getByText('In Fancy, this also sets the sidebar side.')).toBeTruthy();
	});

	it('describes the Photo group with the hint only without a photo', () => {
		const { unmount } = setup(false);
		expect(screen.getByRole('group', { name: 'Photo' })).toHaveAccessibleDescription(HINT);
		unmount();
		setup(true);
		expect(screen.getByRole('group', { name: 'Photo' })).not.toHaveAccessibleDescription(HINT);
	});
});
