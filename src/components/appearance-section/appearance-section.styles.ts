import { styled } from '@mui/material/styles';

export const Section = styled('section')(({ theme }) => ({
	display: 'flex',
	flexDirection: 'column',
	gap: theme.spacing(2),
	minWidth: 0,
}));

export const OptionsFieldset = styled('fieldset')({
	margin: 0,
	padding: 0,
	border: 0,
	minWidth: 0,
});

export const OptionsLegend = styled('legend')(({ theme }) => ({
	...theme.typography.subtitle1,
	padding: 0,
	marginBottom: theme.spacing(1),
}));
