import { styled } from '@mui/material/styles';

export const EditorBox = styled('div')(({ theme }) => ({
	border: `1px solid ${theme.palette.divider}`,
	borderRadius: theme.shape.borderRadius,
	padding: theme.spacing(1, 1.75),
	minHeight: `calc(4 * 1.5em + ${theme.spacing(2)})`,
	cursor: 'text',
	'&:hover': {
		borderColor: theme.palette.text.primary,
	},
	'&:focus-within': {
		borderColor: theme.palette.primary.main,
		boxShadow: `0 0 0 1px ${theme.palette.primary.main}`,
	},
	'& .tiptap': {
		outline: 'none',
		minHeight: 'calc(4 * 1.5em)',
		...theme.typography.body1,
		lineHeight: 1.5,
	},
	'& .tiptap p': { margin: 0 },
	'& .tiptap ul, & .tiptap ol': {
		margin: 0,
		paddingLeft: theme.spacing(3),
	},
	'& .tiptap a': { color: theme.palette.primary.main },
}));

export const Toolbar = styled('div')(({ theme }) => ({
	display: 'flex',
	flexWrap: 'wrap',
	gap: theme.spacing(0.5),
	marginBottom: theme.spacing(0.5),
}));
