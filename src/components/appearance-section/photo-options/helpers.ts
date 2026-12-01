import type { PhotoPosition, PhotoShape } from '@/types';

export const SHAPE_OPTIONS: ReadonlyArray<{ value: PhotoShape; label: string }> = [
	{ value: 'circle', label: 'Circle' },
	{ value: 'rounded', label: 'Rounded' },
	{ value: 'square', label: 'Square' },
];

export const POSITION_OPTIONS: ReadonlyArray<{ value: PhotoPosition; label: string }> = [
	{ value: 'left', label: 'Left' },
	{ value: 'right', label: 'Right' },
];

/** Narrows a radio's string value to a known option, or undefined. */
export function findOption<T extends string>(
	options: ReadonlyArray<{ value: T }>,
	raw: string,
): T | undefined {
	return options.find((option) => option.value === raw)?.value;
}
