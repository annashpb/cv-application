import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import type { FormEventHandler, ReactNode } from 'react';

import { useUnsavedChangesWarning } from '@/hooks/use-unsaved-changes-warning';

import { Actions, Fields } from './form-section.styles';

interface FormSectionProps {
	id: string;
	title: string;
	description?: string;
	isDirty: boolean;
	isSubmitting?: boolean;
	onSubmit: FormEventHandler<HTMLFormElement>;
	children: ReactNode;
}

export function FormSection({
	id,
	title,
	description,
	isDirty,
	isSubmitting,
	onSubmit,
	children,
}: Readonly<FormSectionProps>) {
	useUnsavedChangesWarning(isDirty);
	const titleId = `${id}-title`;

	return (
		<section aria-labelledby={titleId}>
			<Typography id={titleId} variant="h5" component="h2">
				{title}
			</Typography>
			{description ? (
				<Typography variant="body2" color="text.secondary">
					{description}
				</Typography>
			) : null}
			<form noValidate onSubmit={onSubmit}>
				<Fields>{children}</Fields>
				<Actions>
					{isDirty ? <Chip label="Unsaved changes" color="warning" size="small" /> : null}
					<Button type="submit" variant="contained" disabled={isSubmitting}>
						Save
					</Button>
				</Actions>
			</form>
		</section>
	);
}
