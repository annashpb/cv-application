import { styled } from '@mui/material/styles';

export const Page = styled('div')(({ theme }) => ({
	minHeight: '100vh',
	display: 'flex',
	flexDirection: 'column',
	backgroundColor: theme.palette.background.default,
	color: theme.palette.text.primary,
}));

export const Header = styled('header')(({ theme }) => ({
	padding: theme.spacing(3, 2),
	[theme.breakpoints.up('lg')]: {
		padding: theme.spacing(4),
	},
}));

export const Title = styled('h1')(({ theme }) => ({
	...theme.typography.h4,
	margin: 0,
}));

export const Description = styled('p')(({ theme }) => ({
	...theme.typography.body1,
	margin: theme.spacing(1, 0, 0),
	maxWidth: '65ch',
	color: theme.palette.text.secondary,
}));

export const Main = styled('main')(({ theme }) => ({
	flex: 1,
	display: 'grid',
	gridTemplateColumns: 'minmax(0, 1fr)',
	gap: theme.spacing(3),
	padding: theme.spacing(0, 2, 3),
	[theme.breakpoints.up('lg')]: {
		gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 3fr)',
		alignItems: 'start',
		gap: theme.spacing(4),
		padding: theme.spacing(0, 4, 4),
	},
}));

export const PreviewPane = styled('aside')(({ theme }) => ({
	...theme.typography.body2,
	color: theme.palette.text.secondary,
	minWidth: 0,
	[theme.breakpoints.up('lg')]: {
		gridColumn: 1,
		gridRow: 1,
		position: 'sticky',
		top: theme.spacing(2),
	},
}));

export const FormColumn = styled('div')(({ theme }) => ({
	display: 'flex',
	flexDirection: 'column',
	gap: theme.spacing(3),
	minWidth: 0,
	[theme.breakpoints.up('lg')]: {
		gridColumn: 2,
		gridRow: 1,
	},
}));

export const Footer = styled('footer')(({ theme }) => ({
	...theme.typography.body2,
	color: theme.palette.text.secondary,
	display: 'flex',
	flexWrap: 'wrap',
	alignItems: 'center',
	gap: theme.spacing(1),
	padding: theme.spacing(2),
	borderTop: `1px solid ${theme.palette.divider}`,
	[theme.breakpoints.up('lg')]: {
		padding: theme.spacing(2, 4),
		justifyContent: 'flex-end',
	},
}));
