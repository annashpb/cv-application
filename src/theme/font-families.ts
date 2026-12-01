import type { TemplateId } from '@/types';

// react-pdf-free, so the DOCX builder can read it without loading react-pdf.
export const PDF_FONTS: Record<TemplateId, { family: string; emphasisWeight: 500 | 600 }> = {
	classic: { family: 'Source Serif 4', emphasisWeight: 600 },
	material: { family: 'Roboto', emphasisWeight: 500 },
	fancy: { family: 'Inter', emphasisWeight: 600 },
};
