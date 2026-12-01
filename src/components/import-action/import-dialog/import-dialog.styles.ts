import { styled } from '@mui/material/styles';

export const DropZone = styled('div')(({ theme }) => ({
	display: 'flex',
	flexDirection: 'column',
	alignItems: 'center',
	gap: theme.spacing(1),
	padding: theme.spacing(3),
	marginTop: theme.spacing(2),
	border: `2px dashed ${theme.palette.divider}`,
	borderRadius: theme.shape.borderRadius,
	textAlign: 'center',
}));

export const SummaryList = styled('dl')(({ theme }) => ({
	margin: 0,
	display: 'grid',
	rowGap: theme.spacing(0.5),
}));
