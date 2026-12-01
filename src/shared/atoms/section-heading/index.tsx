import Typography from '@mui/material/Typography';

interface SectionHeadingProps {
	id: string;
	title: string;
	description?: string;
}

export function SectionHeading({ id, title, description }: Readonly<SectionHeadingProps>) {
	return (
		<>
			<Typography id={id} variant="h5" component="h2">
				{title}
			</Typography>
			{description ? (
				<Typography variant="body2" color="text.secondary">
					{description}
				</Typography>
			) : null}
		</>
	);
}
