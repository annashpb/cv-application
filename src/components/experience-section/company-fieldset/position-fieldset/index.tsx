import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import { type Control, useWatch } from 'react-hook-form';

import { FormTextField } from '@/components/shared/atoms/form-text-field';
import { MonthYearField } from '@/components/shared/molecules/month-year-field';

import type { ExperienceFormValues } from '../../helpers';
import { DutiesField } from './duties-field';
import { DatesRow, Fieldset, HeaderRow, Legend } from './position-fieldset.styles';

const PRESENT_HINT = 'Still working here? Leave this empty and it will show as “Present”.';

interface PositionFieldsetProps {
	companyIndex: number;
	index: number;
	control: Control<ExperienceFormValues>;
	onRemove: () => void;
	isNewest: boolean;
	canRemove: boolean;
}

export function PositionFieldset({
	companyIndex,
	index,
	control,
	onRemove,
	isNewest,
	canRemove,
}: Readonly<PositionFieldsetProps>) {
	const number = index + 1;
	const prefix = `companies.${companyIndex}.positions.${index}` as const;
	const end = useWatch({ control, name: `${prefix}.end` });

	return (
		<Fieldset>
			<Legend>Position {number}</Legend>
			<HeaderRow>
				<IconButton
					type="button"
					aria-label={`Remove position ${number}`}
					onClick={onRemove}
					disabled={!canRemove}
				>
					<DeleteIcon />
				</IconButton>
			</HeaderRow>
			<FormTextField
				name={`${prefix}.title`}
				control={control}
				label="Job title / Position"
				required
			/>
			<FormTextField
				name={`${prefix}.subtitle`}
				control={control}
				label="Subtitle"
				helperText="Optional, e.g. project and tech stack"
			/>
			<DatesRow>
				<MonthYearField name={`${prefix}.start`} control={control} label="Start date" required />
				<MonthYearField
					name={`${prefix}.end`}
					control={control}
					label="End date"
					helperText={isNewest && !end ? PRESENT_HINT : undefined}
				/>
			</DatesRow>
			<DutiesField name={`${prefix}.duties`} control={control} />
		</Fieldset>
	);
}
