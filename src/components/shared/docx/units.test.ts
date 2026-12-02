import { describe, expect, it } from 'vitest';

import { pxToHalfPoints, pxToImagePixels, pxToTwips, toDocxColor } from './units';

describe('docx units', () => {
	it('converts px to half-points', () => {
		expect(pxToHalfPoints(10)).toBe(20);
	});
	it('converts px to twips', () => {
		expect(pxToTwips(40)).toBe(800);
	});
	it('converts points to 96-dpi image pixels', () => {
		expect(pxToImagePixels(72)).toBe(96);
	});
	it('strips # and uppercases colours', () => {
		expect(toDocxColor('#3b2e8f')).toBe('3B2E8F');
	});
});
