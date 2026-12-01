import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';

export const Grid = styled('div')(({ theme }) => ({
	display: 'grid',
	gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))',
	gap: theme.spacing(1),
}));

export const Swatch = styled('div')(({ theme }) => ({
	display: 'flex',
	width: '100%',
	height: 32,
	borderRadius: theme.shape.borderRadius,
	overflow: 'hidden',
}));

export const Stripe = styled(Box, {
	shouldForwardProp: (prop) => prop !== 'bordered',
})<{ bordered?: boolean }>(({ theme, bordered }) => ({
	flex: 1,
	borderLeft: bordered ? `1px solid ${theme.palette.divider}` : 0,
}));
