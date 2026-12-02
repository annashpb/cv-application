import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { type Control, useFieldArray } from 'react-hook-form';

import { FormTextField } from '@/components/shared/atoms/form-text-field';
import { MoveButtons } from '@/components/shared/atoms/move-buttons';
import { createId } from '@/utils/create-id';

import type { IndicatorsFormValues } from '../helpers';
import { EmptyState, ItemList, ItemRow } from '../indicators-section.styles';

interface StrengthsFieldProps {
	control: Control<IndicatorsFormValues>;
}

export function StrengthsField({ control }: Readonly<StrengthsFieldProps>) {
	const { fields, append, remove, move } = useFieldArray({ control, name: 'softSkills' });

	return (
		<div>
			{fields.length === 0 ? (
				<EmptyState>
					<Typography>No strengths added yet.</Typography>
				</EmptyState>
			) : (
				<ItemList>
					{fields.map((field, index) => (
						<ItemRow key={field.id}>
							<FormTextField
								name={`softSkills.${index}.label`}
								control={control}
								label={`Strength ${index + 1}`}
							/>
							<MoveButtons index={index} count={fields.length} itemLabel="strength" onMove={move} />
							<IconButton
								type="button"
								aria-label={`Remove strength ${index + 1}`}
								onClick={() => remove(index)}
							>
								<DeleteIcon />
							</IconButton>
						</ItemRow>
					))}
				</ItemList>
			)}
			<Button
				type="button"
				size="small"
				startIcon={<AddIcon />}
				onClick={() => append({ id: createId(), label: '' })}
				sx={{ mt: 1 }}
			>
				Add strength
			</Button>
		</div>
	);
}
