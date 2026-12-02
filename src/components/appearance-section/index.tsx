import { useMemo } from 'react';

import { SectionHeading } from '@/components/shared/atoms/section-heading';
import { useCvStore } from '@/store';
import { getPalette } from '@/theme/palettes';
import { resolveAppearance } from '@/utils/resolve-appearance';

import { Section } from './appearance-section.styles';
import { DatesOptions } from './dates-options';
import { PalettePicker } from './palette-picker';
import { PhotoOptions } from './photo-options';
import { TemplatePicker } from './template-picker';

export function AppearanceSection() {
	const storedAppearance = useCvStore((state) => state.appearance);
	const hasPhoto = useCvStore((state) => Boolean(state.cv.general.photo));
	const setAppearance = useCvStore((state) => state.setAppearance);
	const appearance = useMemo(() => resolveAppearance(storedAppearance), [storedAppearance]);
	const palette = getPalette(appearance.paletteId);

	return (
		<Section aria-labelledby="appearance-title">
			<SectionHeading
				id="appearance-title"
				title="Appearance"
				description="Changes apply right away."
			/>
			<TemplatePicker
				value={appearance.template}
				onChange={(template) => setAppearance({ template })}
				palette={palette}
				photoShape={appearance.photoShape}
				photoPosition={appearance.photoPosition}
			/>
			<PalettePicker value={palette.id} onChange={(paletteId) => setAppearance({ paletteId })} />
			<PhotoOptions
				shape={appearance.photoShape}
				position={appearance.photoPosition}
				hasPhoto={hasPhoto}
				onChange={setAppearance}
			/>
			<DatesOptions
				yearsOnly={appearance.yearsOnly}
				onChange={(yearsOnly) => setAppearance({ yearsOnly })}
			/>
		</Section>
	);
}
