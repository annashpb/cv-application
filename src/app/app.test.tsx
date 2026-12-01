import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderWithProviders } from '@/test/render-with-providers';

import { App } from '.';

describe('App', () => {
	it('renders one h1 and the page landmarks', () => {
		renderWithProviders(<App />);
		expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
		expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('CV Builder');
		expect(screen.getByRole('banner')).toBeInTheDocument();
		expect(screen.getByRole('main')).toBeInTheDocument();
		expect(screen.getByRole('complementary', { name: 'Preview' })).toBeInTheDocument();
		expect(screen.getByRole('contentinfo')).toBeInTheDocument();
	});

	it('renders the six form sections in order', () => {
		renderWithProviders(<App />);
		const titles = [
			'General',
			'Indicators',
			'Experience',
			'Previous experience',
			'Education',
			'Appearance',
		];
		for (const name of titles) {
			expect(screen.getByRole('region', { name })).toBeInTheDocument();
		}
		const headings = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
		expect(headings).toEqual(titles);
	});
});
