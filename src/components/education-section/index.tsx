import { yupResolver } from '@hookform/resolvers/yup';
import AddIcon from '@mui/icons-material/Add';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useEffect } from 'react';
import { useFieldArray, useForm, useWatch } from 'react-hook-form';

import { FormSection } from '@/components/shared/molecules/form-section';
import { useCvStore, useNotificationStore } from '@/store';

import { EducationFieldset } from './education-fieldset';
import { EducationList, EmptyState } from './education-section.styles';
import {
	createEmptyEducation,
	type EducationFormValues,
	fromEducationFormValues,
	toEducationFormValues,
} from './helpers';
import { educationSchema } from './schema';

export function EducationSection() {
	const setEducation = useCvStore((state) => state.setEducation);
	const notify = useNotificationStore((state) => state.notify);

	const { control, handleSubmit, reset, formState, trigger, getValues, getFieldState } =
		useForm<EducationFormValues>({
			defaultValues: toEducationFormValues(useCvStore.getState().cv.education),
			resolver: yupResolver(educationSchema),
		});
	const { fields, append, remove } = useFieldArray({ control, name: 'items' });
	const items = useWatch({ control, name: 'items' });
	const startsKey = (items ?? []).map((item) => item.start).join('|');
	const { isSubmitted } = formState;

	// An end date's rule depends on its start date, so after the first Save re-check the end
	// dates that have a value or an error (clears a stale "before the start" message).
	useEffect(() => {
		if (!isSubmitted) return;
		const endNames = getValues('items').map((_, index) => `items.${index}.end` as const);
		const toCheck = endNames.filter(
			(name) => Boolean(getValues(name)) || getFieldState(name).invalid,
		);
		if (toCheck.length > 0) void trigger(toCheck);
	}, [startsKey, isSubmitted, getValues, getFieldState, trigger]);

	const onSubmit = handleSubmit((values) => {
		setEducation(fromEducationFormValues(values));
		notify('Education saved');
		reset(values);
	});

	return (
		<FormSection
			id="education"
			title="Education"
			isDirty={formState.isDirty}
			isSubmitting={formState.isSubmitting}
			onSubmit={onSubmit}
		>
			{fields.length === 0 ? (
				<EmptyState>
					<Typography>No education added yet.</Typography>
				</EmptyState>
			) : (
				<EducationList>
					{fields.map((field, index) => (
						<li key={field.id}>
							<EducationFieldset index={index} control={control} onRemove={() => remove(index)} />
						</li>
					))}
				</EducationList>
			)}
			<Button
				type="button"
				variant="outlined"
				startIcon={<AddIcon />}
				onClick={() => append(createEmptyEducation())}
				sx={{ alignSelf: 'flex-start' }}
			>
				Add education
			</Button>
		</FormSection>
	);
}
