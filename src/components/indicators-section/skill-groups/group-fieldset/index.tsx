import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import type { Control } from 'react-hook-form';

import { FormTextField } from '@/components/shared/atoms/form-text-field';
import { MoveButtons } from '@/components/shared/atoms/move-buttons';

import type { IndicatorsFormValues } from '../../helpers';
import { Fieldset, ItemRow, Legend } from '../../indicators-section.styles';
import { SkillList } from '../../skill-list';

interface GroupFieldsetProps {
	index: number;
	count: number;
	control: Control<IndicatorsFormValues>;
	onMove: (from: number, to: number) => void;
	onRemove: () => void;
}

export function GroupFieldset({
	index,
	count,
	control,
	onMove,
	onRemove,
}: Readonly<GroupFieldsetProps>) {
	const number = index + 1;

	return (
		<Fieldset>
			<Legend>Group {number}</Legend>
			<ItemRow as="div">
				<FormTextField
					name={`technicalGroups.${index}.name`}
					control={control}
					label="Group name"
					required
				/>
				<MoveButtons index={index} count={count} itemLabel="group" onMove={onMove} />
				<IconButton type="button" aria-label={`Remove group ${number}`} onClick={onRemove}>
					<DeleteIcon />
				</IconButton>
			</ItemRow>
			<SkillList name={`technicalGroups.${index}.skills`} control={control} />
		</Fieldset>
	);
}
