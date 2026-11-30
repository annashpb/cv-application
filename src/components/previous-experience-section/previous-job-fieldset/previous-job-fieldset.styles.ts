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
	...theme.typography.subtitle2,
	padding: theme.spacing(0, 1),
}));

export const HeaderRow = styled('div')(({ theme }) => ({
	display: 'flex',
	justifyContent: 'flex-end',
	gap: theme.spacing(1),
}));

export const DatesRow = styled('div')(({ theme }) => ({
	display: 'grid',
	gridTemplateColumns: '1fr',
	gap: theme.spacing(2),
	alignItems: 'start',
	[theme.breakpoints.up('sm')]: {
		gridTemplateColumns: '1fr 1fr',
	},
}));
