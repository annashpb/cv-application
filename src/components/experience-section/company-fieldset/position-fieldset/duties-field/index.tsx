import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { type Control, useFieldArray } from 'react-hook-form';

import { FormTextField } from '@/components/shared/atoms/form-text-field';
import { MoveButtons } from '@/components/shared/atoms/move-buttons';
import { createId } from '@/utils/create-id';

import type { ExperienceFormValues } from '../../../helpers';

interface DutiesFieldProps {
	name: `companies.${number}.positions.${number}.duties`;
	control: Control<ExperienceFormValues>;
}

export function DutiesField({ name, control }: Readonly<DutiesFieldProps>) {
	const { fields, append, remove, move } = useFieldArray({ control, name });

	return (
		<Box>
			<Box
				component="ul"
				sx={{
					listStyle: 'none',
					m: 0,
					p: 0,
					display: 'flex',
					flexDirection: 'column',
					gap: 2,
				}}
			>
				{fields.map((field, index) => (
					<Box
						component="li"
						key={field.id}
						sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}
					>
						<FormTextField
							name={`${name}.${index}.text`}
							control={control}
							label={`Duty or achievement ${index + 1}`}
							multiline
							minRows={2}
						/>
						<MoveButtons index={index} count={fields.length} itemLabel="duty" onMove={move} />
						<IconButton
							type="button"
							aria-label={`Remove duty ${index + 1}`}
							onClick={() => remove(index)}
						>
							<DeleteIcon />
						</IconButton>
					</Box>
				))}
			</Box>
			<Button
				type="button"
				size="small"
				startIcon={<AddIcon />}
				onClick={() => append({ id: createId(), text: '' })}
				sx={{ mt: 1 }}
			>
				Add duty or achievement
			</Button>
		</Box>
	);
}
