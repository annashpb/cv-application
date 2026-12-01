import type { PhotoShape } from '@/types';

const ROUNDED_RATIO = 0.08;

export function photoCornerRadius(shape: PhotoShape, size: number): number {
	if (shape === 'circle') return size / 2;
	if (shape === 'rounded') return size * ROUNDED_RATIO;
	return 0;
}
