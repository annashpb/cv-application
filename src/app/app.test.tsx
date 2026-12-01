import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, onTestFinished, vi } from 'vitest';

import { AppProviders } from '@/app/app-providers';
import { createEmptyCv, DEFAULT_APPEARANCE, useCvStore } from '@/store';
import { expectNoAxeViolations } from '@/test/axe';
import { SAMPLE_CV } from '@/test/fixtures/sample-cv';
import { renderWithProviders } from '@/test/render-with-providers';

import { App } from '.';

vi.mock('@/components/cv-preview/helpers', async (orig) => ({
	...(await orig<typeof import('@/components/cv-preview/helpers')>()),
	drawFirstPage: vi.fn(),
}));

vi.mock('@/utils/render-pdf-blob', () => ({
	renderPdfBlob: vi.fn(() => Promise.resolve(new Blob())),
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

	it('re-initialises section forms after replaceAll', () => {
		renderWithProviders(<App />);
		const name = screen.getByRole('textbox', { name: /^full name/i });
		fireEvent.change(name, { target: { value: 'Typed but unsaved' } });
		expect(screen.getByText('Unsaved changes')).toBeInTheDocument();

		act(() => {
			useCvStore.getState().replaceAll({ cv: SAMPLE_CV, appearance: DEFAULT_APPEARANCE });
		});

		expect(screen.getByRole('textbox', { name: /^full name/i })).toHaveValue(
			SAMPLE_CV.general.name,
		);
		expect(screen.queryByText('Unsaved changes')).not.toBeInTheDocument();
		const event = new Event('beforeunload', { cancelable: true });
		window.dispatchEvent(event);
		expect(event.defaultPrevented).toBe(false);
	});
	describe('accessibility', () => {
		beforeEach(() => {
			act(() => {
				useCvStore.getState().replaceAll({ cv: createEmptyCv(), appearance: DEFAULT_APPEARANCE });
			});
		});

		it('has no axe violations with an empty CV', async () => {
			const { container } = renderWithProviders(<App />);
			await expectNoAxeViolations(container);
		});

		it('has no axe violations with the sample CV loaded', async () => {
			const { container } = renderWithProviders(<App />);
			act(() => {
				useCvStore.getState().replaceAll({ cv: SAMPLE_CV, appearance: DEFAULT_APPEARANCE });
			});
			await expectNoAxeViolations(container);
		});

		it('has no axe violations with plain technical skills', async () => {
			const { container } = renderWithProviders(<App />);
			act(() => {
				useCvStore.getState().replaceAll({
					cv: { ...SAMPLE_CV, indicators: { ...SAMPLE_CV.indicators, technicalMode: 'plain' } },
					appearance: DEFAULT_APPEARANCE,
				});
			});
			await expectNoAxeViolations(container);
		});

		it('has no axe violations with the import dialog open', async () => {
			const root = document.createElement('div');
			root.id = 'root';
			document.body.append(root);
			onTestFinished(() => root.remove());
			render(<App />, { container: root, wrapper: AppProviders });
			fireEvent.click(screen.getByRole('button', { name: 'Import JSON' }));
			await screen.findByRole('dialog');
			await waitFor(() => expect(screen.getByRole('dialog')).toBeVisible());
			expect(root).toHaveAttribute('inert');
			await expectNoAxeViolations(document.body);
		});

		it('offers import in the header and downloads in the footer', () => {
			renderWithProviders(<App />);
			const header = screen.getByRole('banner');
			const footer = screen.getByRole('contentinfo');
			expect(within(header).getByRole('button', { name: 'Import JSON' })).toBeInTheDocument();
			expect(within(footer).getByRole('button', { name: /download pdf/i })).toBeInTheDocument();
			expect(within(footer).queryByRole('button', { name: 'Import JSON' })).not.toBeInTheDocument();
		});
	});
});
