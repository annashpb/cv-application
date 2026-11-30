import AddIcon from '@mui/icons-material/Add';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { type Control, useFieldArray } from 'react-hook-form';

import { createEmptyGroup, type IndicatorsFormValues } from '../helpers';
import { EmptyState, ItemList } from '../indicators-section.styles';
import { GroupFieldset } from './group-fieldset';

interface SkillGroupsProps {
	control: Control<IndicatorsFormValues>;
}

export function SkillGroups({ control }: Readonly<SkillGroupsProps>) {
	const { fields, append, remove, move } = useFieldArray({ control, name: 'technicalGroups' });

	return (
		<div>
			{fields.length === 0 ? (
				<EmptyState>
					<Typography>No groups added yet.</Typography>
				</EmptyState>
			) : (
				<ItemList>
					{fields.map((field, index) => (
						<li key={field.id}>
							<GroupFieldset
								index={index}
								count={fields.length}
								control={control}
								onMove={move}
								onRemove={() => remove(index)}
							/>
						</li>
					))}
				</ItemList>
			)}
			<Button
				type="button"
				variant="outlined"
				startIcon={<AddIcon />}
				onClick={() => append(createEmptyGroup())}
				sx={{ mt: 1 }}
			>
				Add group
			</Button>
		</div>
	);
}
