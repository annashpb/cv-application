import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';

import { FormTextField } from '@/components/shared/atoms/form-text-field';
import { FormSection } from '@/components/shared/molecules/form-section';
import { RichTextField } from '@/components/shared/molecules/rich-text-field';
import { useCvStore, useNotificationStore } from '@/store';

import { FieldColumn, TopRow } from './general-section.styles';
import { fromGeneralFormValues, type GeneralFormValues, toGeneralFormValues } from './helpers';
import { PhotoField } from './photo-field';
import { generalSchema } from './schema';

export function GeneralSection() {
	const setGeneral = useCvStore((state) => state.setGeneral);
	const notify = useNotificationStore((state) => state.notify);

	const { control, handleSubmit, reset, formState } = useForm<GeneralFormValues>({
		defaultValues: toGeneralFormValues(useCvStore.getState().cv.general),
		resolver: yupResolver(generalSchema),
	});

	const onSubmit = handleSubmit((values) => {
		const saved = fromGeneralFormValues(values);
		setGeneral(saved);
		notify('General saved');
		reset(toGeneralFormValues(saved));
	});

	return (
		<FormSection
			id="general"
			title="General"
			isDirty={formState.isDirty}
			isSubmitting={formState.isSubmitting}
			onSubmit={onSubmit}
		>
			<TopRow>
				<PhotoField name="photo" control={control} />
				<FieldColumn>
					<FormTextField
						name="name"
						control={control}
						label="Full name"
						required
						autoComplete="name"
					/>
					<FormTextField
						name="jobTitle"
						control={control}
						label="Job title"
						required
						autoComplete="organization-title"
					/>
					<FormTextField
						name="email"
						control={control}
						label="Email"
						type="email"
						required
						autoComplete="email"
					/>
					<FormTextField
						name="phone"
						control={control}
						label="Phone"
						type="tel"
						autoComplete="tel"
					/>
					<FormTextField
						name="location"
						control={control}
						label="Location"
						autoComplete="address-level2"
					/>
					<FormTextField name="linkedinUrl" control={control} label="LinkedIn URL" />
				</FieldColumn>
			</TopRow>
			<RichTextField name="about" control={control} label="Profile / About" />
			<RichTextField
				name="extra"
				control={control}
				label="Extra"
				helperText="Shown as a highlighted quote on your CV."
			/>
		</FormSection>
	);
}
