import { Font } from '@react-pdf/renderer';
import { describe, expect, it, vi } from 'vitest';

import { PDF_FONTS, registerPdfFonts } from './fonts';

describe('PDF fonts', () => {
	it('maps each template to its family', () => {
		expect(PDF_FONTS.classic.family).toBe('Source Serif 4');
		expect(PDF_FONTS.material.family).toBe('Roboto');
		expect(PDF_FONTS.fancy.family).toBe('Inter');
	});

	it('registers once', () => {
		const spy = vi.spyOn(Font, 'register');
		registerPdfFonts();
		registerPdfFonts();
		expect(spy).toHaveBeenCalledTimes(3);
	});
});
