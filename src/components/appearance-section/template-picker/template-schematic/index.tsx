import { useTheme } from '@mui/material/styles';
import type { ComponentType } from 'react';

import type { Palette, PhotoPosition, PhotoShape, TemplateId } from '@/types';
import { photoCornerRadius } from '@/utils/photo-corner-radius';

interface SchematicProps {
	palette: Palette;
	photoShape: PhotoShape;
	photoPosition: PhotoPosition;
}

interface Colors {
	photo: string;
	line: string;
	strong: string;
	rule: string;
}

// Layout units live in the 105 x 148 viewBox (A4 ratio): MARGIN is the page
// margin, PHOTO_SIZE the photo square, SIDEBAR_WIDTH the Fancy sidebar width.
const WIDTH = 105;
const HEIGHT = 148;
const PHOTO_SIZE = 22;
const MARGIN = 8;
const SIDEBAR_WIDTH = 34;

function Bar({
	x,
	y,
	w,
	h = 2,
	fill,
	part,
}: Readonly<{
	x: number;
	y: number;
	w: number;
	h?: number;
	fill: string;
	part?: string;
}>) {
	return <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} data-part={part} />;
}

function Photo({
	x,
	y,
	shape,
	fill,
}: Readonly<{ x: number; y: number; shape: PhotoShape; fill: string }>) {
	return (
		<rect
			data-part="photo"
			x={x}
			y={y}
			width={PHOTO_SIZE}
			height={PHOTO_SIZE}
			rx={photoCornerRadius(shape, PHOTO_SIZE)}
			fill={fill}
		/>
	);
}

/** Photo in the header on the chosen side, name and job title bars opposite. */
function Header({
	palette,
	photoShape,
	photoPosition,
	colors,
}: Readonly<SchematicProps & { colors: Colors }>) {
	const photoX = photoPosition === 'left' ? MARGIN : WIDTH - MARGIN - PHOTO_SIZE;
	const textX = photoPosition === 'left' ? MARGIN + PHOTO_SIZE + 6 : MARGIN;
	return (
		<>
			<Photo x={photoX} y={MARGIN} shape={photoShape} fill={colors.photo} />
			<Bar x={textX} y={MARGIN + 3} w={44} h={4} fill={colors.strong} />
			<Bar x={textX} y={MARGIN + 12} w={30} fill={palette.accent} part="title" />
		</>
	);
}

function BodyLines({
	y,
	x,
	w,
	count,
	fill,
}: Readonly<{ y: number; x: number; w: number; count: number; fill: string }>) {
	return Array.from({ length: count }, (_, i) => (
		<Bar key={i} x={x} y={y + i * 5} w={i === count - 1 ? w * 0.6 : w} fill={fill} />
	));
}

function ClassicDraw(props: Readonly<SchematicProps & { colors: Colors }>) {
	const { colors } = props;
	const w = WIDTH - MARGIN * 2;
	return (
		<>
			<Header {...props} />
			<rect data-part="rule" x={MARGIN} y={38} width={w} height={0.6} fill={colors.rule} />
			<Bar x={MARGIN} y={44} w={26} h={3} fill={colors.strong} part="heading" />
			<BodyLines x={MARGIN} y={52} w={w} count={4} fill={colors.line} />
			<rect data-part="rule" x={MARGIN} y={78} width={w} height={0.6} fill={colors.rule} />
			<Bar x={MARGIN} y={84} w={30} h={3} fill={colors.strong} part="heading" />
			<BodyLines x={MARGIN} y={92} w={w} count={5} fill={colors.line} />
		</>
	);
}

function MaterialDraw(props: Readonly<SchematicProps & { colors: Colors }>) {
	const { colors, palette } = props;
	const w = WIDTH - MARGIN * 2;
	return (
		<>
			<Header {...props} />
			<Bar x={MARGIN} y={44} w={28} h={3} fill={palette.main} part="heading" />
			<BodyLines x={MARGIN} y={52} w={w} count={4} fill={colors.line} />
			<Bar x={MARGIN} y={80} w={34} h={3} fill={palette.main} part="heading" />
			<BodyLines x={MARGIN} y={88} w={w} count={5} fill={colors.line} />
		</>
	);
}

function FancyDraw({
	palette,
	photoShape,
	photoPosition,
	colors,
}: Readonly<SchematicProps & { colors: Colors }>) {
	const sidebarX = photoPosition === 'left' ? 0 : WIDTH - SIDEBAR_WIDTH;
	const mainX = photoPosition === 'left' ? SIDEBAR_WIDTH + 8 : MARGIN;
	const mainW = WIDTH - SIDEBAR_WIDTH - 8 - MARGIN;
	const lineX = mainX + 3;
	const textX = mainX + 9;
	return (
		<>
			<rect
				data-part="sidebar"
				x={sidebarX}
				y={0}
				width={SIDEBAR_WIDTH}
				height={HEIGHT}
				fill={palette.tint}
			/>
			<Photo
				x={sidebarX + (SIDEBAR_WIDTH - PHOTO_SIZE) / 2}
				y={MARGIN}
				shape={photoShape}
				fill={colors.photo}
			/>
			<Bar x={sidebarX + 6} y={44} w={SIDEBAR_WIDTH - 12} fill={colors.line} />
			<Bar x={sidebarX + 6} y={51} w={SIDEBAR_WIDTH - 16} fill={colors.line} />
			<Bar x={mainX} y={MARGIN + 3} w={mainW * 0.8} h={4} fill={colors.strong} />
			<Bar x={mainX} y={MARGIN + 12} w={mainW * 0.5} fill={palette.accent} part="title" />
			<Bar x={mainX} y={38} w={mainW * 0.45} h={3} fill={palette.main} part="heading" />
			<line
				data-part="timeline"
				x1={lineX}
				y1={50}
				x2={lineX}
				y2={130}
				stroke={palette.main}
				strokeWidth={0.8}
			/>
			{[50, 78, 106].map((y) => (
				<g key={y}>
					<circle data-part="timeline" cx={lineX} cy={y + 1} r={2} fill={palette.main} />
					<Bar x={textX} y={y} w={mainW - 6} fill={palette.accent} part="title" />
					<BodyLines x={textX} y={y + 6} w={mainW - 6} count={3} fill={colors.line} />
				</g>
			))}
		</>
	);
}

const DRAW: Record<TemplateId, ComponentType<Readonly<SchematicProps & { colors: Colors }>>> = {
	classic: ClassicDraw,
	material: MaterialDraw,
	fancy: FancyDraw,
};

export function TemplateSchematic({
	template,
	palette,
	photoShape,
	photoPosition,
}: Readonly<SchematicProps & { template: TemplateId }>) {
	const theme = useTheme();
	const colors: Colors = {
		photo: theme.palette.grey[400],
		line: theme.palette.grey[300],
		strong: theme.palette.text.primary,
		rule: theme.palette.divider,
	};
	const Draw = DRAW[template];
	return (
		<svg
			viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
			width="100%"
			aria-hidden="true"
			focusable="false"
			style={{
				display: 'block',
				maxWidth: 140,
				background: theme.palette.background.paper,
				boxShadow: theme.shadows[1],
			}}
		>
			<Draw
				palette={palette}
				photoShape={photoShape}
				photoPosition={photoPosition}
				colors={colors}
			/>
		</svg>
	);
}
