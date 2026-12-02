import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { SectionHeading } from './index';

describe('SectionHeading', () => {
	it('renders an h2 with the id and the description', () => {
		render(
			<SectionHeading id="appearance-title" title="Appearance" description="Changes apply." />,
		);

		const heading = screen.getByRole('heading', { level: 2, name: 'Appearance' });
		expect(heading).toHaveAttribute('id', 'appearance-title');
		expect(screen.getByText('Changes apply.')).toBeInTheDocument();
	});

	it('omits the description when not given', () => {
		render(<SectionHeading id="x-title" title="X" />);

		expect(screen.getByRole('heading', { level: 2, name: 'X' })).toBeInTheDocument();
	});
});
