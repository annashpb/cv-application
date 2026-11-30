import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';

export const Fieldset = styled('fieldset')(({ theme }) => ({
	margin: 0,
	padding: theme.spacing(2),
	border: `1px solid ${theme.palette.divider}`,
	borderRadius: theme.shape.borderRadius,
	display: 'flex',
	flexDirection: 'column',
	gap: theme.spacing(2),
	minWidth: 0,
}));

export const Legend = styled('legend')(({ theme }) => ({
	...theme.typography.subtitle1,
	padding: theme.spacing(0, 1),
}));

export const ItemList = styled('ul')(({ theme }) => ({
	listStyle: 'none',
	margin: 0,
	padding: 0,
	display: 'flex',
	flexDirection: 'column',
	gap: theme.spacing(2),
}));

export const ItemRow = styled('li')(({ theme }) => ({
	display: 'flex',
	gap: theme.spacing(1),
	alignItems: 'flex-start',
}));

export const EmptyState = styled(Box)(({ theme }) => ({
	color: theme.palette.text.secondary,
}));

export const LanguageFields = styled('div')(({ theme }) => ({
	display: 'flex',
	flex: 1,
	minWidth: 0,
	flexDirection: 'column',
	gap: theme.spacing(2),
	[theme.breakpoints.up('md')]: {
		flexDirection: 'row',
	},
}));
