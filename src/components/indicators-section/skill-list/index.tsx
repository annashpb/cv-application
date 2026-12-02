import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormHelperText from '@mui/material/FormHelperText';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { type Control, Controller, get, useFieldArray, useFormState } from 'react-hook-form';

import { FormTextField } from '@/components/shared/atoms/form-text-field';
import { MoveButtons } from '@/components/shared/atoms/move-buttons';

import { createEmptySkill, type IndicatorsFormValues } from '../helpers';
import { EmptyState, ItemList, ItemRow } from '../indicators-section.styles';

interface SkillListProps {
	name: 'technicalSkills' | `technicalGroups.${number}.skills`;
	control: Control<IndicatorsFormValues>;
}

export function SkillList({ name, control }: Readonly<SkillListProps>) {
	const { fields, append, remove, move } = useFieldArray({ control, name });
	const { errors } = useFormState({ control, name });
	const listError = get(errors, name) as
		{ message?: string; root?: { message?: string } } | undefined;
	const listMessage = listError?.root?.message ?? listError?.message;

	return (
		<div>
			{fields.length === 0 ? (
				<EmptyState>
					<Typography>No skills added yet.</Typography>
				</EmptyState>
			) : (
				<ItemList>
					{fields.map((field, index) => (
						<ItemRow key={field.id}>
							<FormTextField
								name={`${name}.${index}.label`}
								control={control}
								label={`Skill ${index + 1}`}
							/>
							<Controller
								name={`${name}.${index}.highlighted`}
								control={control}
								render={({ field: highlight }) => (
									<Checkbox
										checked={Boolean(highlight.value)}
										onChange={(event) => highlight.onChange(event.target.checked)}
										onBlur={highlight.onBlur}
										icon={<StarBorderIcon />}
										checkedIcon={<StarIcon />}
										slotProps={{
											input: { 'aria-label': `Highlight skill ${index + 1}`, ref: highlight.ref },
										}}
									/>
								)}
							/>
							<MoveButtons index={index} count={fields.length} itemLabel="skill" onMove={move} />
							<IconButton
								type="button"
								aria-label={`Remove skill ${index + 1}`}
								onClick={() => remove(index)}
							>
								<DeleteIcon />
							</IconButton>
						</ItemRow>
					))}
				</ItemList>
			)}
			{listMessage ? <FormHelperText error>{listMessage}</FormHelperText> : null}
			<Button
				type="button"
				size="small"
				startIcon={<AddIcon />}
				onClick={() => append(createEmptySkill())}
				sx={{ mt: 1 }}
			>
				Add skill
			</Button>
		</div>
	);
}
