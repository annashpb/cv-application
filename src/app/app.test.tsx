import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { renderWithProviders } from '@/test/render-with-providers';

import { App } from '.';

vi.mock('@/components/cv-preview/helpers', async (orig) => ({
	...(await orig<typeof import('@/components/cv-preview/helpers')>()),
	renderPdfBlob: vi.fn(),
	drawFirstPage: vi.fn(),
}));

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
		const headings = screen
			.getAllByRole('heading', { level: 2 })
			.map((h) => h.textContent)
			.filter((t) => t !== 'Preview');
		expect(headings).toEqual(titles);
	});

	it('renders the live preview heading inside the Preview aside', () => {
		renderWithProviders(<App />);
		const aside = screen.getByRole('complementary', { name: 'Preview' });
		expect(within(aside).getByRole('heading', { level: 2, name: 'Preview' })).toBeInTheDocument();
	});
});
