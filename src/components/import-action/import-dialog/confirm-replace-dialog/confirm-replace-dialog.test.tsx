import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { renderWithProviders } from '@/test/render-with-providers';

import { ConfirmReplaceDialog } from '.';

describe('ConfirmReplaceDialog', () => {
	it('shows the spec copy', () => {
		renderWithProviders(<ConfirmReplaceDialog open onCancel={vi.fn()} onConfirm={vi.fn()} />);
		const dialog = screen.getByRole('alertdialog', { name: 'Replace your current CV?' });
		expect(dialog).toHaveTextContent(
			"Everything you've entered will be overwritten by the imported file. This can't be undone.",
		);
	});

	it('calls onConfirm for Replace and onCancel for Cancel', () => {
		const onCancel = vi.fn();
		const onConfirm = vi.fn();
		renderWithProviders(<ConfirmReplaceDialog open onCancel={onCancel} onConfirm={onConfirm} />);
		fireEvent.click(screen.getByRole('button', { name: 'Replace' }));
		expect(onConfirm).toHaveBeenCalledTimes(1);
		fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
		expect(onCancel).toHaveBeenCalledTimes(1);
	});
});
