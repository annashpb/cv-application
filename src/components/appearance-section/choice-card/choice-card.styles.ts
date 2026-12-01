import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';

export const Card = styled('label', {
	shouldForwardProp: (prop) => prop !== 'selected',
})<{ selected: boolean }>(({ theme, selected }) => ({
	position: 'relative',
	display: 'flex',
	flexDirection: 'column',
	gap: theme.spacing(0.5),
	padding: theme.spacing(1),
	cursor: 'pointer',
	borderRadius: theme.shape.borderRadius,
	border: `2px solid ${selected ? theme.palette.primary.main : theme.palette.divider}`,
	'&:hover': { borderColor: selected ? theme.palette.primary.main : theme.palette.grey[500] },
	'&:has(input:focus-visible)': {
		outline: `2px solid ${theme.palette.primary.main}`,
		outlineOffset: 2,
	},
}));

export const HiddenRadio = styled('input')({
	position: 'absolute',
	width: 1,
	height: 1,
	margin: -1,
	padding: 0,
	border: 0,
	overflow: 'hidden',
	clip: 'rect(0 0 0 0)',
	clipPath: 'inset(50%)',
	whiteSpace: 'nowrap',
});

export const Visual = styled(Box)({
	display: 'flex',
	justifyContent: 'center',
});
