import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';
import FormHelperText from '@mui/material/FormHelperText';
import { useId } from 'react';

import type { Appearance } from '@/types';

import { OptionsFieldset, OptionsLegend } from '../appearance-section.styles';

type YearsOnly = Appearance['yearsOnly'];

interface DatesOptionsProps {
	yearsOnly: YearsOnly;
	onChange: (yearsOnly: YearsOnly) => void;
}

export function DatesOptions({ yearsOnly, onChange }: Readonly<DatesOptionsProps>) {
	const helpId = useId();
	return (
		<OptionsFieldset aria-describedby={helpId}>
			<OptionsLegend>Dates</OptionsLegend>
			<FormGroup>
				<FormControlLabel
					label="Years only in Previous experience"
					control={
						<Checkbox
							checked={yearsOnly.previousExperience}
							onChange={(event) =>
								onChange({ ...yearsOnly, previousExperience: event.target.checked })
							}
						/>
					}
				/>
				<FormControlLabel
					label="Years only in Education"
					control={
						<Checkbox
							checked={yearsOnly.education}
							onChange={(event) => onChange({ ...yearsOnly, education: event.target.checked })}
						/>
					}
				/>
			</FormGroup>
			<FormHelperText id={helpId}>
				For example 2019 – 2021 instead of Apr 2019 – Nov 2021.
			</FormHelperText>
		</OptionsFieldset>
	);
}
