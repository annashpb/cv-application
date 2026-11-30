import { cleanup, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useForm } from 'react-hook-form';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { renderWithProviders } from '@/test/render-with-providers';

import { PhotoField } from './index';

vi.mock('./crop-dialog/helpers', () => ({
	getCroppedImage: vi.fn().mockResolvedValue('data:image/jpeg;base64,AAA'),
}));

// jsdom has no layout, so the real cropper never reports a crop area.
vi.mock('react-easy-crop', async () => {
	const { useEffect } = await import('react');
	return {
		default: function MockCropper({
			onCropComplete,
		}: {
			onCropComplete: (a: unknown, b: unknown) => void;
		}) {
			useEffect(() => {
				onCropComplete({}, { x: 0, y: 0, width: 10, height: 10 });
				// Report once on mount; the real prop is a new function every render.
				// eslint-disable-next-line react-hooks/exhaustive-deps
			}, []);
			return null;
		},
	};
});

type Values = { photo: string };

function Harness({ photo = '' }: { photo?: string }) {
	const { control } = useForm<Values>({ defaultValues: { photo } });
	return <PhotoField<Values> name="photo" control={control} />;
}

function fileOf(name: string, type: string) {
	return new File(['x'], name, { type });
}

beforeEach(() => {
	URL.createObjectURL = vi.fn(() => 'blob:fake');
	URL.revokeObjectURL = vi.fn();
});

afterEach(() => {
	cleanup();
	vi.clearAllMocks();
});

describe('PhotoField', () => {
	it('rejects a GIF inline without opening the dialog', async () => {
		const user = userEvent.setup({ applyAccept: false });
		renderWithProviders(<Harness />);
		await user.upload(screen.getByTestId('photo-input'), fileOf('a.gif', 'image/gif'));
		expect(await screen.findByRole('alert')).toHaveTextContent('Use a JPEG, PNG or WebP image.');
		expect(screen.queryByText('Crop your photo')).not.toBeInTheDocument();
	});

	it('stores the cropped data URL after Use photo', async () => {
		const user = userEvent.setup();
		renderWithProviders(<Harness />);
		await user.upload(screen.getByTestId('photo-input'), fileOf('a.png', 'image/png'));
		expect(await screen.findByText('Crop your photo')).toBeInTheDocument();
		await user.click(screen.getByRole('button', { name: 'Use photo' }));
		const img = await screen.findByAltText('Your photo');
		expect(img.getAttribute('src')).toMatch(/^data:image\/jpeg/);
		await waitFor(() => expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:fake'));
	});

	it('Cancel keeps the previous photo', async () => {
		const user = userEvent.setup();
		renderWithProviders(<Harness photo="data:old" />);
		await user.upload(screen.getByTestId('photo-input'), fileOf('a.png', 'image/png'));
		await user.click(await screen.findByRole('button', { name: 'Cancel' }));
		expect(screen.getByAltText('Your photo')).toHaveAttribute('src', 'data:old');
	});

	it('Remove photo clears the value', async () => {
		const user = userEvent.setup();
		renderWithProviders(<Harness photo="data:old" />);
		await user.click(screen.getByRole('button', { name: 'Remove photo' }));
		expect(screen.getByRole('button', { name: 'Upload photo' })).toBeInTheDocument();
		expect(screen.queryByAltText('Your photo')).not.toBeInTheDocument();
	});
});
