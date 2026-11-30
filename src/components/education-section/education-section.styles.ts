import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';

export const EducationList = styled('ul')(({ theme }) => ({
	listStyle: 'none',
	margin: 0,
	padding: 0,
	display: 'flex',
	flexDirection: 'column',
	gap: theme.spacing(3),
}));

export const EmptyState = styled(Box)(({ theme }) => ({
	color: theme.palette.text.secondary,
}));
