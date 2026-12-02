import { yupResolver } from '@hookform/resolvers/yup';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import { Controller, useForm, useWatch } from 'react-hook-form';

import { FormSection } from '@/components/shared/molecules/form-section';
import { useCvStore, useNotificationStore } from '@/store';

import {
	fromIndicatorsFormValues,
	type IndicatorsFormValues,
	toIndicatorsFormValues,
} from './helpers';
import { Fieldset, Legend } from './indicators-section.styles';
import { LanguagesField } from './languages-field';
import { indicatorsSchema } from './schema';
import { SkillGroups } from './skill-groups';
import { SkillList } from './skill-list';
import { StrengthsField } from './strengths-field';

export function IndicatorsSection() {
	const setIndicators = useCvStore((state) => state.setIndicators);
	const notify = useNotificationStore((state) => state.notify);

	const { control, handleSubmit, reset, formState } = useForm<IndicatorsFormValues>({
		defaultValues: toIndicatorsFormValues(useCvStore.getState().cv.indicators),
		resolver: yupResolver(indicatorsSchema),
	});
	const mode = useWatch({ control, name: 'technicalMode' });

	const onSubmit = handleSubmit((values) => {
		const saved = fromIndicatorsFormValues(values);
		setIndicators(saved);
		notify('Indicators saved');
		reset(toIndicatorsFormValues(saved));
	});

	return (
		<FormSection
			id="indicators"
			title="Indicators"
			isDirty={formState.isDirty}
			isSubmitting={formState.isSubmitting}
			onSubmit={onSubmit}
		>
			<Fieldset>
				<Legend>Technical skills</Legend>
				<FormControl>
					<FormLabel id="technical-mode-label">Show skills as</FormLabel>
					<Controller
						name="technicalMode"
						control={control}
						render={({ field }) => (
							<RadioGroup
								row
								aria-labelledby="technical-mode-label"
								name={field.name}
								value={field.value}
								onChange={(event) => field.onChange(event.target.value)}
							>
								<FormControlLabel value="plain" control={<Radio />} label="One list" />
								<FormControlLabel value="grouped" control={<Radio />} label="Groups" />
							</RadioGroup>
						)}
					/>
				</FormControl>
				{mode === 'grouped' ? (
					<SkillGroups control={control} />
				) : (
					<SkillList name="technicalSkills" control={control} />
				)}
			</Fieldset>
			<Fieldset>
				<Legend>Strengths</Legend>
				<StrengthsField control={control} />
			</Fieldset>
			<Fieldset>
				<Legend>Languages</Legend>
				<LanguagesField control={control} />
			</Fieldset>
		</FormSection>
	);
}
