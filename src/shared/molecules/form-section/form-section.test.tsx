import { cleanup, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { renderWithProviders } from '@/test/render-with-providers';

import { FormSection } from '.';

afterEach(cleanup);

describe('FormSection', () => {
	it('is a labelled region with a Save button and a dirty chip', () => {
		renderWithProviders(
			<FormSection id="general" title="General" isDirty onSubmit={vi.fn()}>
				x
			</FormSection>,
		);
		expect(screen.getByRole('region', { name: 'General' })).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('type', 'submit');
		expect(screen.getByText('Unsaved changes')).toBeInTheDocument();
	});

	it('hides the chip when clean and disables Save while submitting', () => {
		renderWithProviders(
			<FormSection id="general" title="General" isDirty={false} isSubmitting onSubmit={vi.fn()}>
				x
			</FormSection>,
		);
		expect(screen.queryByText('Unsaved changes')).not.toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled();
	});
});
