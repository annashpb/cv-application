import { describe, expect, it } from 'vitest';

import { DEFAULT_APPEARANCE } from '@/store/defaults';
import type { Appearance } from '@/types';

import { resolveAppearance } from './resolve-appearance';

const unknown = (patch: Record<string, unknown>) =>
	({ ...DEFAULT_APPEARANCE, ...patch }) as unknown as Appearance;

describe('resolveAppearance', () => {
	it('replaces an unknown template with the default', () => {
		expect(resolveAppearance(unknown({ template: 'modern' })).template).toBe('fancy');
	});

	it('replaces an unknown photo shape with the default', () => {
		expect(resolveAppearance(unknown({ photoShape: 'hexagon' })).photoShape).toBe('circle');
	});

	it('replaces an unknown photo position with the default', () => {
		expect(resolveAppearance(unknown({ photoPosition: 'top' })).photoPosition).toBe('right');
	});

	it('replaces an unknown palette with the default', () => {
		expect(resolveAppearance(unknown({ paletteId: 'mint' })).paletteId).toBe('indigo');
	});

	it('returns a valid appearance unchanged', () => {
		const valid: Appearance = {
			template: 'classic',
			paletteId: 'forest',
			photoShape: 'square',
			photoPosition: 'left',
			yearsOnly: { previousExperience: true, education: false },
		};
		expect(resolveAppearance(valid)).toEqual(valid);
	});
});
