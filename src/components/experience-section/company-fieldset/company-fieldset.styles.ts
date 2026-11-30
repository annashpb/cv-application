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

export const PositionList = styled('ul')(({ theme }) => ({
	listStyle: 'none',
	margin: 0,
	padding: 0,
	display: 'flex',
	flexDirection: 'column',
	gap: theme.spacing(2),
}));

export const HeaderRow = styled('div')(({ theme }) => ({
	display: 'flex',
	justifyContent: 'flex-end',
	gap: theme.spacing(1),
}));
