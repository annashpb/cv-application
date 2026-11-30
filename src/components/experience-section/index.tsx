import { yupResolver } from '@hookform/resolvers/yup';
import AddBusinessIcon from '@mui/icons-material/AddBusiness';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useFieldArray, useForm, useWatch } from 'react-hook-form';

import { FormSection } from '@/shared/molecules/form-section';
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

	const { control, handleSubmit, reset, formState } = useForm<ExperienceFormValues>({
		defaultValues: toExperienceFormValues(useCvStore.getState().cv.experience),
		resolver: yupResolver(experienceSchema),
	});
	const { fields, append, remove } = useFieldArray({ control, name: 'companies' });
	const companies = useWatch({ control, name: 'companies' });
	const newestPositionId = findNewestPositionId(companies ?? []);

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
