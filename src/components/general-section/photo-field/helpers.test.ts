import { describe, expect, it } from 'vitest';

import { validatePhotoFile } from './helpers';

function fileOfSize(size: number, type: string): File {
	return new File([new Uint8Array(size)], 'photo', { type });
}

describe('validatePhotoFile', () => {
	it('rejects unsupported types', () => {
		expect(validatePhotoFile(new File(['x'], 'a.heic', { type: 'image/heic' }))).toBe(
			'Use a JPEG, PNG or WebP image.',
		);
	});

	it('rejects files over 5 MB', () => {
		expect(validatePhotoFile(fileOfSize(6 * 1024 * 1024, 'image/jpeg'))).toBe(
			'The image must be 5 MB or smaller.',
		);
	});

	it('accepts a small PNG', () => {
		expect(validatePhotoFile(fileOfSize(1024, 'image/png'))).toBeNull();
	});
});
