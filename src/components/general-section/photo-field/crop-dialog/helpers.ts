import type { Area } from 'react-easy-crop';

function loadImage(src: string): Promise<HTMLImageElement> {
	return new Promise((resolve, reject) => {
		const image = new Image();
		image.onload = () => resolve(image);
		image.onerror = () => reject(new Error('Could not load the image'));
		image.src = src;
	});
}

export async function getCroppedImage(src: string, area: Area, size = 400): Promise<string> {
	const image = await loadImage(src);
	const canvas = document.createElement('canvas');
	canvas.width = size;
	canvas.height = size;
	const context = canvas.getContext('2d');
	if (!context) {
		throw new Error('Canvas is not supported');
	}
	context.drawImage(image, area.x, area.y, area.width, area.height, 0, 0, size, size);
	return canvas.toDataURL('image/jpeg', 0.85);
}
