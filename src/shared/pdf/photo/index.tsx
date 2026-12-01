import { Image } from '@react-pdf/renderer';

import type { PhotoShape } from '@/types';
import { photoCornerRadius } from '@/utils/photo-corner-radius';

interface PdfPhotoProps {
	src: string;
	shape: PhotoShape;
	size: number;
}

export function PdfPhoto({ src, shape, size }: Readonly<PdfPhotoProps>) {
	return (
		<Image
			src={src}
			style={{
				width: `${size}px`,
				height: `${size}px`,
				borderRadius: `${photoCornerRadius(shape, size)}px`,
				objectFit: 'cover',
			}}
		/>
	);
}
