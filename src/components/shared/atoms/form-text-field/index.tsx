import TextField from '@mui/material/TextField';
import { type Control, Controller, type FieldValues, type Path } from 'react-hook-form';

interface FormTextFieldProps<T extends FieldValues> {
	name: Path<T>;
	control: Control<T>;
	label: string;
	required?: boolean;
	type?: string;
	autoComplete?: string;
	multiline?: boolean;
	minRows?: number;
	helperText?: string;
}

export function FormTextField<T extends FieldValues>({
	name,
	control,
	label,
	required,
	type,
	autoComplete,
	multiline,
	minRows,
	helperText,
}: Readonly<FormTextFieldProps<T>>) {
	return (
		<Controller
			name={name}
			control={control}
			render={({ field: { ref, ...field }, fieldState }) => (
				<TextField
					{...field}
					inputRef={ref}
					value={field.value ?? ''}
					label={label}
					required={required}
					type={type}
					autoComplete={autoComplete}
					multiline={multiline}
					minRows={minRows}
					fullWidth
					error={Boolean(fieldState.error)}
					helperText={fieldState.error?.message ?? helperText}
					slotProps={{
						htmlInput: { 'aria-invalid': fieldState.error ? true : undefined },
					}}
				/>
			)}
		/>
	);
}
