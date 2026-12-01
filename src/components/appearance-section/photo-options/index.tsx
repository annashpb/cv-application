import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Typography from '@mui/material/Typography';
import { useId } from 'react';

import type { PhotoPosition, PhotoShape } from '@/types';

import { OptionsFieldset, OptionsLegend } from '../appearance-section.styles';
import { findOption, POSITION_OPTIONS, SHAPE_OPTIONS } from './helpers';

interface PhotoOptionsProps {
	shape: PhotoShape;
	position: PhotoPosition;
	hasPhoto: boolean;
	onChange: (patch: { photoShape?: PhotoShape; photoPosition?: PhotoPosition }) => void;
}

export function PhotoOptions({ shape, position, hasPhoto, onChange }: Readonly<PhotoOptionsProps>) {
	const id = useId();
	const shapeLabelId = `${id}-shape-label`;
	const positionLabelId = `${id}-position-label`;
	const hintId = `${id}-hint`;
	const positionHelpId = `${id}-position-help`;
	return (
		<OptionsFieldset aria-describedby={hasPhoto ? undefined : hintId}>
			<OptionsLegend>Photo</OptionsLegend>
			{!hasPhoto && (
				<Typography id={hintId} variant="body2" color="text.secondary" sx={{ mb: 1 }}>
					No photo yet. Add one in General.
				</Typography>
			)}
			<div>
				<FormLabel component="span" id={shapeLabelId}>
					Shape
				</FormLabel>
				<RadioGroup
					row
					name={`${id}-shape`}
					aria-labelledby={shapeLabelId}
					value={shape}
					onChange={(event) => {
						const next = findOption(SHAPE_OPTIONS, event.target.value);
						if (next) onChange({ photoShape: next });
					}}
				>
					{SHAPE_OPTIONS.map((option) => (
						<FormControlLabel
							key={option.value}
							value={option.value}
							control={<Radio />}
							label={option.label}
						/>
					))}
				</RadioGroup>
			</div>
			<div>
				<FormLabel component="span" id={positionLabelId}>
					Position
				</FormLabel>
				<RadioGroup
					row
					name={`${id}-position`}
					aria-labelledby={positionLabelId}
					aria-describedby={positionHelpId}
					value={position}
					onChange={(event) => {
						const next = findOption(POSITION_OPTIONS, event.target.value);
						if (next) onChange({ photoPosition: next });
					}}
				>
					{POSITION_OPTIONS.map((option) => (
						<FormControlLabel
							key={option.value}
							value={option.value}
							control={<Radio />}
							label={option.label}
						/>
					))}
				</RadioGroup>
				<FormHelperText id={positionHelpId}>
					In Fancy, this also sets the sidebar side.
				</FormHelperText>
			</div>
		</OptionsFieldset>
	);
}
