import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';

export const Options = styled(Box)(({ theme }) => ({
	display: 'grid',
	gap: theme.spacing(1.5),
	gridTemplateColumns: '1fr',
	[theme.breakpoints.up('sm')]: {
		gridTemplateColumns: 'repeat(3, 1fr)',
	},
}));
