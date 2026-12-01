import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';

import { Card, HiddenRadio, Visual } from './choice-card.styles';

interface ChoiceCardProps<T extends string> {
	name: string;
	value: T;
	checked: boolean;
	label: string;
	caption?: string;
	onSelect: (value: T) => void;
	children: ReactNode;
}

export function ChoiceCard<T extends string>({
	name,
	value,
	checked,
	label,
	caption,
	onSelect,
	children,
}: Readonly<ChoiceCardProps<T>>) {
	return (
		<Card selected={checked}>
			<HiddenRadio
				type="radio"
				name={name}
				value={value}
				checked={checked}
				onChange={() => onSelect(value)}
			/>
			<Visual>{children}</Visual>
			<Typography variant="body2" sx={{ fontWeight: checked ? 600 : 400 }}>
				{label}
			</Typography>
			{caption ? (
				<Typography variant="caption" color="text.secondary">
					{caption}
				</Typography>
			) : null}
		</Card>
	);
}
