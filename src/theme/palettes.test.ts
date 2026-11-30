import { getContrastRatio } from '@mui/material/styles';
import { expect, it } from 'vitest';

import type { PaletteId, PaletteKind } from '@/types';

import { DEFAULT_PALETTE_ID, getPalette, PALETTES } from './palettes';

it('has 10 palettes: 4 monochromatic, 3 analogous, 3 complementary', () => {
	expect(PALETTES).toHaveLength(10);
	const count = (k: PaletteKind) => PALETTES.filter((p) => p.kind === k).length;
	expect([count('monochromatic'), count('analogous'), count('complementary')]).toEqual([4, 3, 3]);
});

it('has unique ids', () => expect(new Set(PALETTES.map((p) => p.id)).size).toBe(10));

it.each(PALETTES)('$name: main and accent reach AA (4.5:1) on white and on tint', (p) => {
	for (const fg of [p.main, p.accent]) {
		expect(getContrastRatio(fg, '#ffffff')).toBeGreaterThanOrEqual(4.5);
		expect(getContrastRatio(fg, p.tint)).toBeGreaterThanOrEqual(4.5);
	}
});

// Stale or hand-edited localStorage can still hold an id that is no longer in the union.
it('getPalette falls back to default for unknown id', () =>
	expect(getPalette('nope' as PaletteId).id).toBe(DEFAULT_PALETTE_ID));
