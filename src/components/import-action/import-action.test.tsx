import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, onTestFinished } from 'vitest';

import { AppProviders } from '@/app/app-providers';

import { ImportAction } from '.';
import { IMPORT_ACTION_COPY } from './helpers';

describe('ImportAction', () => {
	it('describes the button with the hint', () => {
		render(<ImportAction />, { wrapper: AppProviders });
		expect(
			screen.getByRole('button', { name: IMPORT_ACTION_COPY.button }),
		).toHaveAccessibleDescription(IMPORT_ACTION_COPY.hint);
	});

	it('opens the import dialog and returns focus on Escape', async () => {
		// The page behind the dialog is only made inert when it is the `#root` mount point.
		const root = document.createElement('div');
		root.id = 'root';
		document.body.append(root);
		onTestFinished(() => root.remove());
		render(<ImportAction />, { container: root, wrapper: AppProviders });
		const button = screen.getByRole('button', { name: IMPORT_ACTION_COPY.button });
		await userEvent.click(button);
		expect(screen.getByRole('dialog', { name: 'Import a backup' })).toBeInTheDocument();
		await userEvent.keyboard('{Escape}');
		await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
		await waitFor(() => expect(button).toHaveFocus());
		expect(root).not.toHaveAttribute('inert');
	});
});
