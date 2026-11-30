import { Box, styled } from '@mui/material';

export const PHOTO_SIZE = 120;

export const Placeholder = styled(Box)(({ theme }) => ({
	width: PHOTO_SIZE,
	height: PHOTO_SIZE,
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
	border: `1px dashed ${theme.palette.divider}`,
	borderRadius: theme.shape.borderRadius,
	color: theme.palette.text.secondary,
}));

export const PhotoImage = styled('img')({
	width: PHOTO_SIZE,
	height: PHOTO_SIZE,
	borderRadius: '50%',
	objectFit: 'cover',
});

export const HiddenInput = styled('input')({
	position: 'absolute',
	width: 1,
	height: 1,
	margin: -1,
	padding: 0,
	overflow: 'hidden',
	clip: 'rect(0 0 0 0)',
	whiteSpace: 'nowrap',
	border: 0,
});
