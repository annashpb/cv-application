import type { Palette, PhotoPosition, PhotoShape, TemplateId } from '@/types';

import { OptionsFieldset, OptionsLegend } from '../appearance-section.styles';
import { ChoiceCard } from '../choice-card';
import { TEMPLATES } from './helpers';
import { Options } from './template-picker.styles';
import { TemplateSchematic } from './template-schematic';

interface TemplatePickerProps {
	value: TemplateId;
	onChange: (id: TemplateId) => void;
	palette: Palette;
	photoShape: PhotoShape;
	photoPosition: PhotoPosition;
}

export function TemplatePicker({
	value,
	onChange,
	palette,
	photoShape,
	photoPosition,
}: Readonly<TemplatePickerProps>) {
	return (
		<OptionsFieldset>
			<OptionsLegend>Template</OptionsLegend>
			<Options>
				{TEMPLATES.map((template) => (
					<ChoiceCard
						key={template.id}
						name="template"
						value={template.id}
						checked={value === template.id}
						label={template.label}
						caption={template.caption}
						onSelect={onChange}
					>
						<TemplateSchematic
							template={template.id}
							palette={palette}
							photoShape={photoShape}
							photoPosition={photoPosition}
						/>
					</ChoiceCard>
				))}
			</Options>
		</OptionsFieldset>
	);
}
