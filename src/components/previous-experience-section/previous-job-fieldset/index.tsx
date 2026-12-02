import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import type { Control } from 'react-hook-form';

import { FormTextField } from '@/components/shared/atoms/form-text-field';
import { MonthYearField } from '@/components/shared/molecules/month-year-field';

import type { PreviousExperienceFormValues } from '../helpers';
import { DatesRow, Fieldset, HeaderRow, Legend } from './previous-job-fieldset.styles';

interface PreviousJobFieldsetProps {
	index: number;
	control: Control<PreviousExperienceFormValues>;
	onRemove: () => void;
}

export function PreviousJobFieldset({
	index,
	control,
	onRemove,
}: Readonly<PreviousJobFieldsetProps>) {
	const number = index + 1;
	const prefix = `jobs.${index}` as const;

	return (
		<Fieldset>
			<Legend>Previous job {number}</Legend>
			<HeaderRow>
				<IconButton type="button" aria-label={`Remove previous job ${number}`} onClick={onRemove}>
					<DeleteIcon />
				</IconButton>
			</HeaderRow>
			<FormTextField name={`${prefix}.company`} control={control} label="Company" required />
			<FormTextField name={`${prefix}.title`} control={control} label="Job title" required />
			<DatesRow>
				<MonthYearField name={`${prefix}.start`} control={control} label="Start date" required />
				<MonthYearField name={`${prefix}.end`} control={control} label="End date" required />
			</DatesRow>
		</Fieldset>
	);
}
