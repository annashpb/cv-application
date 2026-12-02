// react-pdf px are typographic points, so px * 2 half-points makes the DOCX match the PDF.
export function pxToHalfPoints(px: number): number {
	return px * 2;
}

export function pxToTwips(px: number): number {
	return px * 20;
}

export function toDocxColor(hex: string): string {
	return hex.replace(/^#/, '').toUpperCase();
}

// docx image sizes are in 96-dpi pixels; our px are points (72 dpi).
export function pxToImagePixels(px: number): number {
	return Math.round((px * 4) / 3);
}
