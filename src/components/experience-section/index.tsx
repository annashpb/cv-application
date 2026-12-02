import { yupResolver } from '@hookform/resolvers/yup';
import AddBusinessIcon from '@mui/icons-material/AddBusiness';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useEffect } from 'react';
import { type FieldPath, useFieldArray, useForm, useWatch } from 'react-hook-form';

import { FormSection } from '@/components/shared/molecules/form-section';
import { useCvStore, useNotificationStore } from '@/store';

import { CompanyFieldset } from './company-fieldset';
import { CompanyList, EmptyState } from './experience-section.styles';
import {
	createEmptyCompany,
	type ExperienceFormValues,
	findNewestPositionId,
	fromExperienceFormValues,
	toExperienceFormValues,
} from './helpers';
import { experienceSchema } from './schema';

export function ExperienceSection() {
	const setExperience = useCvStore((state) => state.setExperience);
	const notify = useNotificationStore((state) => state.notify);

	const { control, handleSubmit, reset, formState, trigger, getValues, getFieldState } =
		useForm<ExperienceFormValues>({
			defaultValues: toExperienceFormValues(useCvStore.getState().cv.experience),
			resolver: yupResolver(experienceSchema),
		});
	const { fields, append, remove } = useFieldArray({ control, name: 'companies' });
	const companies = useWatch({ control, name: 'companies' });
	const newestPositionId = findNewestPositionId(companies ?? []);
	const startsKey = (companies ?? [])
		.flatMap((company) => company.positions.map((position) => position.start))
		.join('|');
	const { isSubmitted } = formState;

	// An end date's rules depend on every start date (which position is newest, end ≥ start),
	// so after the first Save re-check the end dates that have a value or an error.
	useEffect(() => {
		if (!isSubmitted) return;
		const endNames = getValues('companies').flatMap((company, companyIndex) =>
			company.positions.map(
				(_, positionIndex) => `companies.${companyIndex}.positions.${positionIndex}.end` as const,
			),
		);
		const toCheck = endNames.filter(
			(name: FieldPath<ExperienceFormValues>) =>
				Boolean(getValues(name)) || getFieldState(name).invalid,
		);
		if (toCheck.length > 0) void trigger(toCheck);
	}, [startsKey, isSubmitted, getValues, getFieldState, trigger]);

	const onSubmit = handleSubmit((values) => {
		setExperience(fromExperienceFormValues(values));
		notify('Experience saved');
		reset(values);
	});

	return (
		<FormSection
			id="experience"
			title="Experience"
			isDirty={formState.isDirty}
			isSubmitting={formState.isSubmitting}
			onSubmit={onSubmit}
		>
			{fields.length === 0 ? (
				<EmptyState>
					<Typography>No experience added yet.</Typography>
				</EmptyState>
			) : (
				<CompanyList>
					{fields.map((field, index) => (
						<li key={field.id}>
							<CompanyFieldset
								index={index}
								control={control}
								onRemove={() => remove(index)}
								newestPositionId={newestPositionId}
							/>
						</li>
					))}
				</CompanyList>
			)}
			<Button
				type="button"
				variant="outlined"
				startIcon={<AddBusinessIcon />}
				onClick={() => append(createEmptyCompany())}
				sx={{ alignSelf: 'flex-start' }}
			>
				Add company
			</Button>
		</FormSection>
	);
}
