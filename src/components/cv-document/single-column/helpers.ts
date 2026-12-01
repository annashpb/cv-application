import type { Palette } from '@/types';

import type { SingleColumnVariant } from './single-column.styles';

export interface SectionTitleStyle {
	color: string;
	fontSize: number;
	rule: boolean;
	uppercase: boolean;
	letterSpacing?: number;
}

const CLASSIC_TITLE: Omit<SectionTitleStyle, 'color'> = {
	fontSize: 11,
	rule: true,
	uppercase: true,
	letterSpacing: 1,
};

const MATERIAL_TITLE: Omit<SectionTitleStyle, 'color'> = {
	fontSize: 13,
	rule: false,
	uppercase: false,
};

const TITLE_BY_VARIANT: Record<SingleColumnVariant, Omit<SectionTitleStyle, 'color'>> = {
	classic: CLASSIC_TITLE,
	material: MATERIAL_TITLE,
};

export function getSectionTitleStyle(
	variant: SingleColumnVariant,
	palette: Palette,
): SectionTitleStyle {
	return { color: palette.main, ...TITLE_BY_VARIANT[variant] };
}
