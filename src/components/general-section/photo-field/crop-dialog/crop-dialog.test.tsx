import { screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { renderWithProviders } from '@/test/render-with-providers';

import { CropDialog } from '.';

vi.mock('react-easy-crop', () => ({ default: () => null }));

function mockMatchMedia(matches: boolean) {
	vi.stubGlobal(
		'matchMedia',
		vi.fn().mockImplementation((query: string) => ({
			matches,
			media: query,
			addEventListener: vi.fn(),
			removeEventListener: vi.fn(),
			addListener: vi.fn(),
			removeListener: vi.fn(),
		})),
	);
}

function renderDialog() {
	renderWithProviders(
		<CropDialog open imageSrc="data:image/png;base64,AA" onCancel={vi.fn()} onConfirm={vi.fn()} />,
	);
}

describe('CropDialog', () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it('is full screen on phones', () => {
		mockMatchMedia(true);
		renderDialog();
		expect(screen.getByRole('dialog')).toHaveClass('MuiDialog-paperFullScreen');
	});

	it('is a regular dialog on wider screens', () => {
		mockMatchMedia(false);
		renderDialog();
		expect(screen.getByRole('dialog')).not.toHaveClass('MuiDialog-paperFullScreen');
	});
});
