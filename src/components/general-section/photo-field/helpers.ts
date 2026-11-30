export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
export const ACCEPTED_PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export const PHOTO_TYPE_ERROR = 'Use a JPEG, PNG or WebP image.';
export const PHOTO_SIZE_ERROR = 'The image must be 5 MB or smaller.';

export function validatePhotoFile(file: File): string | null {
	if (!ACCEPTED_PHOTO_TYPES.includes(file.type)) {
		return PHOTO_TYPE_ERROR;
	}
	if (file.size > MAX_PHOTO_BYTES) {
		return PHOTO_SIZE_ERROR;
	}
	return null;
}
