import { describe, expect, it } from 'vitest';

import { getPalette } from '@/theme/palettes';

import { getSectionTitleStyle } from './helpers';

describe('getSectionTitleStyle', () => {
	const palette = getPalette('claret');

	it('styles Classic headings as uppercase, ruled, 11px, tracked, in the palette colour', () => {
		expect(getSectionTitleStyle('classic', palette)).toEqual({
			color: palette.main,
			fontSize: 11,
			rule: true,
			uppercase: true,
			letterSpacing: 1,
		});
	});

	it('styles Material headings in normal case, unruled, 13px, with no letter spacing', () => {
		const style = getSectionTitleStyle('material', palette);
		expect(style).toEqual({
			color: palette.main,
			fontSize: 13,
			rule: false,
			uppercase: false,
		});
		expect(style).not.toHaveProperty('letterSpacing');
	});
});
