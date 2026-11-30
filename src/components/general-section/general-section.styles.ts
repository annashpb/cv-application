import { styled } from '@mui/material/styles';

export const TopRow = styled('div')(({ theme }) => ({
	display: 'flex',
	flexDirection: 'column',
	gap: theme.spacing(3),
	[theme.breakpoints.up('sm')]: {
		flexDirection: 'row',
		alignItems: 'flex-start',
	},
}));

export const FieldColumn = styled('div')(({ theme }) => ({
	display: 'flex',
	flexDirection: 'column',
	gap: theme.spacing(2),
	flex: 1,
	minWidth: 0,
}));
