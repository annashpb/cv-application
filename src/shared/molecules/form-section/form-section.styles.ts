import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';

export const Actions = styled(Box)(({ theme }) => ({
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'flex-end',
	gap: theme.spacing(2),
	marginTop: theme.spacing(3),
}));

export const Fields = styled(Box)(({ theme }) => ({
	display: 'flex',
	flexDirection: 'column',
	gap: theme.spacing(2),
	marginTop: theme.spacing(2),
}));
