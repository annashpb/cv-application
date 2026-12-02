import DeleteIcon from '@mui/icons-material/Delete';
import Autocomplete from '@mui/material/Autocomplete';
import IconButton from '@mui/material/IconButton';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import { type Control, Controller } from 'react-hook-form';

import { FormTextField } from '@/components/shared/atoms/form-text-field';
import { MoveButtons } from '@/components/shared/atoms/move-buttons';

import { type IndicatorsFormValues, LANGUAGE_LEVELS, LANGUAGES } from '../../helpers';
import { ItemRow, LanguageFields } from '../../indicators-section.styles';

interface LanguageRowProps {
	index: number;
	count: number;
	control: Control<IndicatorsFormValues>;
	onMove: (from: number, to: number) => void;
	onRemove: () => void;
}

export function LanguageRow({
	index,
	count,
	control,
	onMove,
	onRemove,
}: Readonly<LanguageRowProps>) {
	const number = index + 1;

	return (
		<ItemRow>
			<LanguageFields>
				<Controller
					name={`languages.${index}.language`}
					control={control}
					render={({ field, fieldState }) => (
						<Autocomplete
							freeSolo
							fullWidth
							options={LANGUAGES}
							inputValue={field.value ?? ''}
							onInputChange={(_, value) => field.onChange(value)}
							onBlur={field.onBlur}
							renderInput={(params) => (
								<TextField
									{...params}
									inputRef={field.ref}
									label={`Language ${number}`}
									error={Boolean(fieldState.error)}
									helperText={fieldState.error?.message}
								/>
							)}
						/>
					)}
				/>
				<Controller
					name={`languages.${index}.level`}
					control={control}
					render={({ field: { ref, ...field }, fieldState }) => (
						<TextField
							{...field}
							inputRef={ref}
							select
							fullWidth
							label="Level"
							value={field.value ?? ''}
							error={Boolean(fieldState.error)}
							helperText={fieldState.error?.message}
						>
							{LANGUAGE_LEVELS.map((level) => (
								<MenuItem key={level.value} value={level.value}>
									{level.label}
								</MenuItem>
							))}
						</TextField>
					)}
				/>
				<FormTextField
					name={`languages.${index}.note`}
					control={control}
					label="Note"
					helperText="Optional, e.g. IELTS 7.5"
				/>
			</LanguageFields>
			<MoveButtons index={index} count={count} itemLabel="language" onMove={onMove} />
			<IconButton type="button" aria-label={`Remove language ${number}`} onClick={onRemove}>
				<DeleteIcon />
			</IconButton>
		</ItemRow>
	);
}
