import { styled } from '@mui/material/styles';

export const PreviewLink = styled('a')(({ theme }) => ({
	display: 'block',
	borderRadius: theme.shape.borderRadius,
	'&:focus-visible': {
		outline: `3px solid ${theme.palette.primary.main}`,
		outlineOffset: 2,
	},
}));

export const CanvasFrame = styled('div')(({ theme }) => ({
	aspectRatio: '210 / 297',
	width: '100%',
	backgroundColor: theme.palette.background.paper,
	border: `1px solid ${theme.palette.divider}`,
	borderRadius: theme.shape.borderRadius,
	overflow: 'hidden',
	'& canvas': {
		display: 'block',
		width: '100%',
		height: '100%',
	},
}));

export const PageCounter = styled('p')(({ theme }) => ({
	...theme.typography.caption,
	color: theme.palette.text.secondary,
	margin: theme.spacing(1, 0, 0),
}));

export const StatusText = styled('p')(({ theme }) => ({
	...theme.typography.body2,
	color: theme.palette.text.secondary,
	margin: theme.spacing(1, 0, 0),
	minHeight: '1.5em',
	'&[data-error="true"]': {
		color: theme.palette.error.main,
	},
}));

export const EmptyHint = styled('p')(({ theme }) => ({
	...theme.typography.body2,
	color: theme.palette.text.secondary,
	margin: theme.spacing(1, 0, 0),
}));
