import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { type Control, Controller, type FieldValues, type Path } from 'react-hook-form';

import type { YearMonth } from '@/types';

import { fromDayjs, toDayjs } from './helpers';

interface MonthYearFieldProps<T extends FieldValues> {
	name: Path<T>;
	control: Control<T>;
	label: string;
	required?: boolean;
	helperText?: string;
	minDate?: YearMonth;
}

export function MonthYearField<T extends FieldValues>({
	name,
	control,
	label,
	required,
	helperText,
	minDate,
}: Readonly<MonthYearFieldProps<T>>) {
	return (
		<Controller
			name={name}
			control={control}
			render={({ field, fieldState }) => (
				<DatePicker
					label={label}
					views={['year', 'month']}
					openTo="year"
					format="MMM YYYY"
					value={toDayjs(field.value as YearMonth | '')}
					minDate={minDate ? (toDayjs(minDate) ?? undefined) : undefined}
					onChange={(value) => field.onChange(fromDayjs(value))}
					inputRef={field.ref}
					slotProps={{
						textField: {
							fullWidth: true,
							required,
							onBlur: field.onBlur,
							error: Boolean(fieldState.error),
							helperText: fieldState.error?.message ?? helperText,
						},
					}}
				/>
			)}
		/>
	);
}
