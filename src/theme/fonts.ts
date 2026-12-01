import { Font } from '@react-pdf/renderer';

import type { TemplateId } from '@/types';
import { splitLongWord } from '@/utils/split-long-word';

export const PDF_FONTS: Record<TemplateId, { family: string; emphasisWeight: 500 | 600 }> = {
	classic: { family: 'Source Serif 4', emphasisWeight: 600 },
	material: { family: 'Roboto', emphasisWeight: 500 },
	fancy: { family: 'Inter', emphasisWeight: 600 },
};

interface FontFace {
	file: string;
	fontWeight: 400 | 500 | 600 | 700;
	fontStyle: 'normal' | 'italic';
}

const FONT_FILES: Record<TemplateId, FontFace[]> = {
	classic: [
		{ file: 'SourceSerif4-Regular.ttf', fontWeight: 400, fontStyle: 'normal' },
		{ file: 'SourceSerif4-It.ttf', fontWeight: 400, fontStyle: 'italic' },
		{ file: 'SourceSerif4-Semibold.ttf', fontWeight: 600, fontStyle: 'normal' },
		{ file: 'SourceSerif4-Bold.ttf', fontWeight: 700, fontStyle: 'normal' },
	],
	material: [
		{ file: 'Roboto-Regular.ttf', fontWeight: 400, fontStyle: 'normal' },
		{ file: 'Roboto-Italic.ttf', fontWeight: 400, fontStyle: 'italic' },
		{ file: 'Roboto-Medium.ttf', fontWeight: 500, fontStyle: 'normal' },
		{ file: 'Roboto-Bold.ttf', fontWeight: 700, fontStyle: 'normal' },
	],
	fancy: [
		{ file: 'Inter-Regular.ttf', fontWeight: 400, fontStyle: 'normal' },
		{ file: 'Inter-Italic.ttf', fontWeight: 400, fontStyle: 'italic' },
		{ file: 'Inter-SemiBold.ttf', fontWeight: 600, fontStyle: 'normal' },
		{ file: 'Inter-Bold.ttf', fontWeight: 700, fontStyle: 'normal' },
	],
};

let registered = false;

// BASE_URL ends with '/'; outside Vite (node tests) `import.meta.env` can be undefined.
const DEFAULT_FONT_BASE_URL = `${import.meta.env?.BASE_URL ?? '/'}fonts`;

export function registerPdfFonts(baseUrl = DEFAULT_FONT_BASE_URL): void {
	if (registered) return;
	registered = true;
	for (const template of Object.keys(FONT_FILES) as TemplateId[]) {
		Font.register({
			family: PDF_FONTS[template].family,
			fonts: FONT_FILES[template].map(({ file, fontWeight, fontStyle }) => ({
				src: `${baseUrl}/${file}`,
				fontWeight,
				fontStyle,
			})),
		});
	}
	// Break points inside long words (URLs) are plain wraps: `hyphen: null` means no "-" glyph is drawn.
	Font.registerHyphenationCallback((word) => {
		const parts = splitLongWord(word);
		return parts.length > 1 ? parts.map((string) => ({ string, hyphen: null })) : parts;
	});
}
