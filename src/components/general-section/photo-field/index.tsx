import AddAPhoto from '@mui/icons-material/AddAPhoto';
import { Button, FormHelperText, Stack } from '@mui/material';
import { type ChangeEvent, useRef, useState } from 'react';
import { type Control, type FieldValues, type Path, useController } from 'react-hook-form';

import { CropDialog } from './crop-dialog';
import { ACCEPTED_PHOTO_TYPES, validatePhotoFile } from './helpers';
import { HiddenInput, PhotoImage, Placeholder } from './photo-field.styles';

type PhotoFieldProps<T extends FieldValues> = {
	name: Path<T>;
	control: Control<T>;
};

export function PhotoField<T extends FieldValues>({ name, control }: Readonly<PhotoFieldProps<T>>) {
	const { field } = useController({ name, control });
	const inputRef = useRef<HTMLInputElement>(null);
	const [error, setError] = useState<string | null>(null);
	const [pendingSrc, setPendingSrc] = useState<string | null>(null);

	const value = typeof field.value === 'string' ? field.value : '';

	const closeDialog = () => {
		if (pendingSrc) {
			URL.revokeObjectURL(pendingSrc);
		}
		setPendingSrc(null);
	};

	const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		event.target.value = '';
		if (!file) {
			return;
		}
		const message = validatePhotoFile(file);
		setError(message);
		if (!message) {
			setPendingSrc(URL.createObjectURL(file));
		}
	};

	const handleConfirm = (dataUrl: string) => {
		field.onChange(dataUrl);
		closeDialog();
	};

	return (
		<Stack spacing={1} sx={{ alignItems: 'flex-start' }}>
			{value ? (
				<PhotoImage src={value} alt="Your photo" />
			) : (
				<Placeholder aria-hidden="true">
					<AddAPhoto fontSize="large" />
				</Placeholder>
			)}
			<HiddenInput
				ref={inputRef}
				type="file"
				accept={ACCEPTED_PHOTO_TYPES.join(',')}
				onChange={handleFile}
				data-testid="photo-input"
				tabIndex={-1}
				aria-hidden="true"
			/>
			<Stack direction="row" spacing={1}>
				<Button variant="outlined" onClick={() => inputRef.current?.click()}>
					{value ? 'Change photo' : 'Upload photo'}
				</Button>
				{value && (
					<Button color="inherit" onClick={() => field.onChange('')}>
						Remove photo
					</Button>
				)}
			</Stack>
			{error && (
				<FormHelperText error role="alert">
					{error}
				</FormHelperText>
			)}
			{pendingSrc && (
				<CropDialog open imageSrc={pendingSrc} onCancel={closeDialog} onConfirm={handleConfirm} />
			)}
		</Stack>
	);
}
