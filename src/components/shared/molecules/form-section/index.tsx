import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import type { FormEventHandler, ReactNode } from 'react';

import { SectionHeading } from '@/components/shared/atoms/section-heading';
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
			<SectionHeading id={titleId} title={title} description={description} />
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
