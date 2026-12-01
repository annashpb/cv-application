import { styled } from '@mui/material/styles';

export const Wrapper = styled('div')(({ theme }) => ({
	display: 'flex',
	flexWrap: 'wrap',
	alignItems: 'center',
	gap: theme.spacing(1, 2),
	marginTop: theme.spacing(2),
}));

export const Hint = styled('p')(({ theme }) => ({
	...theme.typography.body2,
	margin: 0,
	color: theme.palette.text.secondary,
}));
