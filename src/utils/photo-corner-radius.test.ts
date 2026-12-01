import { describe, expect, it } from 'vitest';

import { photoCornerRadius } from './photo-corner-radius';

describe('photoCornerRadius', () => {
	it('is half the size for a circle', () => {
		expect(photoCornerRadius('circle', 40)).toBe(20);
	});

	it('is 8% of the size for rounded', () => {
		expect(photoCornerRadius('rounded', 400)).toBe(32);
	});

	it('is 0 for square', () => {
		expect(photoCornerRadius('square', 40)).toBe(0);
	});
});
