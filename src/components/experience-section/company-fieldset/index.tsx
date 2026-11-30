import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { type Control, useFieldArray, useWatch } from 'react-hook-form';

import { FormTextField } from '@/shared/atoms/form-text-field';
import type { Id } from '@/types';

import { createEmptyPosition, type ExperienceFormValues } from '../helpers';
import { Fieldset, HeaderRow, Legend, PositionList } from './company-fieldset.styles';
import { PositionFieldset } from './position-fieldset';

interface CompanyFieldsetProps {
	index: number;
	control: Control<ExperienceFormValues>;
	onRemove: () => void;
	newestPositionId: Id | null;
}

export function CompanyFieldset({
	index,
	control,
	onRemove,
	newestPositionId,
}: CompanyFieldsetProps) {
	const number = index + 1;
	const { fields, append, remove } = useFieldArray({
		control,
		name: `companies.${index}.positions`,
	});
	const positions = useWatch({ control, name: `companies.${index}.positions` });

	return (
		<Fieldset>
			<Legend>Company {number}</Legend>
			<HeaderRow>
				<IconButton type="button" aria-label={`Remove company ${number}`} onClick={onRemove}>
					<DeleteIcon />
				</IconButton>
			</HeaderRow>
			<FormTextField
				name={`companies.${index}.name`}
				control={control}
				label="Company name"
				required
			/>
			<FormTextField name={`companies.${index}.location`} control={control} label="Location" />
			<PositionList>
				{fields.map((field, positionIndex) => (
					<li key={field.id}>
						<PositionFieldset
							companyIndex={index}
							index={positionIndex}
							control={control}
							onRemove={() => remove(positionIndex)}
							isNewest={
								newestPositionId !== null && positions?.[positionIndex]?.id === newestPositionId
							}
							canRemove={fields.length > 1}
						/>
					</li>
				))}
			</PositionList>
			<Button
				type="button"
				variant="outlined"
				startIcon={<AddIcon />}
				onClick={() => append(createEmptyPosition())}
				sx={{ alignSelf: 'flex-start' }}
			>
				Add position
			</Button>
		</Fieldset>
	);
}
