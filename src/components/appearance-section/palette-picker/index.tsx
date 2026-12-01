import { PALETTES } from '@/theme/palettes';
import type { PaletteId } from '@/types';

import { OptionsFieldset, OptionsLegend } from '../appearance-section.styles';
import { ChoiceCard } from '../choice-card';
import { Grid, Stripe, Swatch } from './palette-picker.styles';

interface PalettePickerProps {
	value: PaletteId;
	onChange: (id: PaletteId) => void;
}

export function PalettePicker({ value, onChange }: Readonly<PalettePickerProps>) {
	return (
		<OptionsFieldset>
			<OptionsLegend>Colour palette</OptionsLegend>
			<Grid>
				{PALETTES.map((palette) => (
					<ChoiceCard
						key={palette.id}
						name="palette"
						value={palette.id}
						checked={palette.id === value}
						label={palette.name}
						onSelect={onChange}
					>
						<Swatch aria-hidden="true">
							<Stripe data-testid="swatch-stripe" sx={{ bgcolor: palette.main }} />
							<Stripe data-testid="swatch-stripe" sx={{ bgcolor: palette.accent }} />
							<Stripe data-testid="swatch-stripe" bordered sx={{ bgcolor: palette.tint }} />
						</Swatch>
					</ChoiceCard>
				))}
			</Grid>
		</OptionsFieldset>
	);
}
