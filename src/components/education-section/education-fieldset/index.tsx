import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import type { Control } from 'react-hook-form';

import { FormTextField } from '@/components/shared/atoms/form-text-field';
import { MonthYearField } from '@/components/shared/molecules/month-year-field';

import type { EducationFormValues } from '../helpers';
import { DatesRow, Fieldset, HeaderRow, Legend } from './education-fieldset.styles';

interface EducationFieldsetProps {
	index: number;
	control: Control<EducationFormValues>;
	onRemove: () => void;
}

export function EducationFieldset({ index, control, onRemove }: Readonly<EducationFieldsetProps>) {
	const number = index + 1;
	const prefix = `items.${index}` as const;

	return (
		<Fieldset>
			<Legend>Education {number}</Legend>
			<HeaderRow>
				<IconButton type="button" aria-label={`Remove education ${number}`} onClick={onRemove}>
					<DeleteIcon />
				</IconButton>
			</HeaderRow>
			<FormTextField
				name={`${prefix}.school`}
				control={control}
				label="School or university"
				required
			/>
			<FormTextField name={`${prefix}.speciality`} control={control} label="Speciality" required />
			<DatesRow>
				<MonthYearField name={`${prefix}.start`} control={control} label="Start date" required />
				<MonthYearField
					name={`${prefix}.end`}
					control={control}
					label="End date"
					helperText="Leave empty if you're still studying"
				/>
			</DatesRow>
		</Fieldset>
	);
}
