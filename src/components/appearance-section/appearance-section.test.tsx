import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';

import { createEmptyCv, DEFAULT_APPEARANCE } from '@/store/defaults';
import { useCvStore } from '@/store/use-cv-store';
import { renderWithProviders } from '@/test/render-with-providers';
import { getPalette } from '@/theme/palettes';
import type { PaletteId, TemplateId } from '@/types';

import { AppearanceSection } from '.';

describe('AppearanceSection', () => {
	beforeEach(() => useCvStore.setState({ cv: createEmptyCv(), appearance: DEFAULT_APPEARANCE }));

	it('has an h2 and no Save button', () => {
		renderWithProviders(<AppearanceSection />);
		expect(screen.getByRole('region', { name: 'Appearance' })).toBeInTheDocument();
		expect(screen.getByRole('heading', { level: 2, name: 'Appearance' })).toBeInTheDocument();
		expect(screen.queryByRole('button', { name: 'Save' })).toBeNull();
	});

	it('applies a template change to the store at once', async () => {
		renderWithProviders(<AppearanceSection />);
		await userEvent.click(screen.getByRole('radio', { name: /Classic/ }));
		expect(useCvStore.getState().appearance.template).toBe('classic');
	});

	it('applies palette, shape, position and dates', async () => {
		renderWithProviders(<AppearanceSection />);
		await userEvent.click(screen.getByRole('radio', { name: 'Forest' }));
		await userEvent.click(screen.getByRole('radio', { name: 'Square' }));
		await userEvent.click(screen.getByRole('radio', { name: 'Right' }));
		await userEvent.click(screen.getByRole('checkbox', { name: 'Years only in Education' }));
		const { appearance } = useCvStore.getState();
		expect(appearance.paletteId).toBe('forest');
		expect(appearance.photoShape).toBe('square');
		expect(appearance.photoPosition).toBe('right');
		expect(appearance.yearsOnly.education).toBe(true);
	});

	it('shows the default palette for an unknown id', () => {
		useCvStore.setState({ appearance: { ...DEFAULT_APPEARANCE, paletteId: 'mint' as PaletteId } });
		renderWithProviders(<AppearanceSection />);
		expect(screen.getByRole<HTMLInputElement>('radio', { name: 'Indigo' }).checked).toBe(true);
	});

	it('keeps choices after a remount', async () => {
		const { unmount } = renderWithProviders(<AppearanceSection />);
		await userEvent.click(screen.getByRole('radio', { name: 'Forest' }));
		unmount();
		renderWithProviders(<AppearanceSection />);
		expect(screen.getByRole<HTMLInputElement>('radio', { name: 'Forest' }).checked).toBe(true);
	});

	it('redraws thumbnails with the palette', async () => {
		renderWithProviders(<AppearanceSection />);
		await userEvent.click(screen.getByRole('radio', { name: 'Forest' }));
		const card = screen.getByRole('radio', { name: /Fancy/ }).closest('label');
		const sidebar = card?.querySelector('[data-part="sidebar"]');
		expect(sidebar?.getAttribute('fill')).toBe(getPalette('forest').tint);
	});

	it('redraws thumbnails with the photo shape', async () => {
		renderWithProviders(<AppearanceSection />);
		const photo = () =>
			screen
				.getByRole('radio', { name: /Fancy/ })
				.closest('label')
				?.querySelector('[data-part="photo"]');
		expect(photo()?.getAttribute('rx')).not.toBe('0');
		await userEvent.click(screen.getByRole('radio', { name: 'Square' }));
		expect(photo()?.getAttribute('rx')).toBe('0');
	});

	it('shows the default template for an unknown stored template', () => {
		useCvStore.setState({
			appearance: { ...DEFAULT_APPEARANCE, template: 'modern' as unknown as TemplateId },
		});
		renderWithProviders(<AppearanceSection />);
		expect(screen.getByRole<HTMLInputElement>('radio', { name: /Fancy/ }).checked).toBe(true);
	});
});
