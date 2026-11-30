import AddIcon from '@mui/icons-material/Add';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { type Control, useFieldArray } from 'react-hook-form';

import { createEmptyLanguage, type IndicatorsFormValues } from '../helpers';
import { EmptyState, ItemList } from '../indicators-section.styles';
import { LanguageRow } from './language-row';

interface LanguagesFieldProps {
	control: Control<IndicatorsFormValues>;
}

export function LanguagesField({ control }: Readonly<LanguagesFieldProps>) {
	const { fields, append, remove, move } = useFieldArray({ control, name: 'languages' });

	return (
		<div>
			{fields.length === 0 ? (
				<EmptyState>
					<Typography>No languages added yet.</Typography>
				</EmptyState>
			) : (
				<ItemList>
					{fields.map((field, index) => (
						<LanguageRow
							key={field.id}
							index={index}
							count={fields.length}
							control={control}
							onMove={move}
							onRemove={() => remove(index)}
						/>
					))}
				</ItemList>
			)}
			<Button
				type="button"
				size="small"
				startIcon={<AddIcon />}
				onClick={() => append(createEmptyLanguage())}
				sx={{ mt: 1 }}
			>
				Add language
			</Button>
		</div>
	);
}
