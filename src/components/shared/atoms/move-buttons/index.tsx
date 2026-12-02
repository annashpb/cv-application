import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';

interface MoveButtonsProps {
	index: number;
	count: number;
	itemLabel: string;
	onMove: (from: number, to: number) => void;
}

export function MoveButtons({ index, count, itemLabel, onMove }: Readonly<MoveButtonsProps>) {
	if (count < 2) return null;

	return (
		<Box sx={{ display: 'flex' }}>
			<IconButton
				type="button"
				size="small"
				aria-label={`Move ${itemLabel} ${index + 1} up`}
				disabled={index === 0}
				onClick={() => onMove(index, index - 1)}
			>
				<ArrowUpwardIcon fontSize="small" />
			</IconButton>
			<IconButton
				type="button"
				size="small"
				aria-label={`Move ${itemLabel} ${index + 1} down`}
				disabled={index === count - 1}
				onClick={() => onMove(index, index + 1)}
			>
				<ArrowDownwardIcon fontSize="small" />
			</IconButton>
		</Box>
	);
}
