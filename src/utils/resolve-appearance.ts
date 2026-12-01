import { DEFAULT_APPEARANCE } from '@/store/defaults';
import { getPalette } from '@/theme/palettes';
import type { Appearance, PhotoPosition, PhotoShape, TemplateId } from '@/types';

const TEMPLATE_IDS: readonly TemplateId[] = ['classic', 'material', 'fancy'];
const PHOTO_SHAPES: readonly PhotoShape[] = ['circle', 'rounded', 'square'];
const PHOTO_POSITIONS: readonly PhotoPosition[] = ['left', 'right'];

function pick<T extends string>(allowed: readonly T[], value: T, fallback: T): T {
	return allowed.includes(value) ? value : fallback;
}

// Stored values can be stale or hand-edited: replace unknown ones with the defaults.
export function resolveAppearance(appearance: Appearance): Appearance {
	return {
		...appearance,
		template: pick(TEMPLATE_IDS, appearance.template, DEFAULT_APPEARANCE.template),
		paletteId: getPalette(appearance.paletteId).id,
		photoShape: pick(PHOTO_SHAPES, appearance.photoShape, DEFAULT_APPEARANCE.photoShape),
		photoPosition: pick(
			PHOTO_POSITIONS,
			appearance.photoPosition,
			DEFAULT_APPEARANCE.photoPosition,
		),
	};
}
