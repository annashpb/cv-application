import { yupResolver } from '@hookform/resolvers/yup';
import AddIcon from '@mui/icons-material/Add';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useEffect } from 'react';
import { useFieldArray, useForm, useWatch } from 'react-hook-form';

import { FormSection } from '@/components/shared/molecules/form-section';
import { useCvStore, useNotificationStore } from '@/store';

import {
	createEmptyPreviousJob,
	fromPreviousExperienceFormValues,
	type PreviousExperienceFormValues,
	toPreviousExperienceFormValues,
} from './helpers';
import { EmptyState, JobList } from './previous-experience-section.styles';
import { PreviousJobFieldset } from './previous-job-fieldset';
import { previousExperienceSchema } from './schema';

export function PreviousExperienceSection() {
	const setPreviousExperience = useCvStore((state) => state.setPreviousExperience);
	const notify = useNotificationStore((state) => state.notify);

	const { control, handleSubmit, reset, formState, trigger, getValues, getFieldState } =
		useForm<PreviousExperienceFormValues>({
			defaultValues: toPreviousExperienceFormValues(useCvStore.getState().cv.previousExperience),
			resolver: yupResolver(previousExperienceSchema),
		});
	const { fields, append, remove } = useFieldArray({ control, name: 'jobs' });
	const jobs = useWatch({ control, name: 'jobs' });
	const startsKey = (jobs ?? []).map((job) => job.start).join('|');
	const { isSubmitted } = formState;

	// An end date must not be before its start, so after the first Save re-check
	// the end dates that have a value or an error whenever a start changes.
	useEffect(() => {
		if (!isSubmitted) return;
		const toCheck = getValues('jobs')
			.map((_, index) => `jobs.${index}.end` as const)
			.filter((name) => Boolean(getValues(name)) || getFieldState(name).invalid);
		if (toCheck.length > 0) void trigger(toCheck);
	}, [startsKey, isSubmitted, getValues, getFieldState, trigger]);

	const onSubmit = handleSubmit((values) => {
		setPreviousExperience(fromPreviousExperienceFormValues(values));
		notify('Previous experience saved');
		reset(values);
	});

	return (
		<FormSection
			id="previous-experience"
			title="Previous experience"
			description="Earlier roles shown briefly: company, title and dates."
			isDirty={formState.isDirty}
			isSubmitting={formState.isSubmitting}
			onSubmit={onSubmit}
		>
			{fields.length === 0 ? (
				<EmptyState>
					<Typography>No previous experience added yet.</Typography>
				</EmptyState>
			) : (
				<JobList>
					{fields.map((field, index) => (
						<li key={field.id}>
							<PreviousJobFieldset index={index} control={control} onRemove={() => remove(index)} />
						</li>
					))}
				</JobList>
			)}
			<Button
				type="button"
				variant="outlined"
				startIcon={<AddIcon />}
				onClick={() => append(createEmptyPreviousJob())}
				sx={{ alignSelf: 'flex-start' }}
			>
				Add previous job
			</Button>
		</FormSection>
	);
}
