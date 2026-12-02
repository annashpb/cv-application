import type { Appearance, CvData } from '@/types';
import { resolveAppearance } from '@/utils/resolve-appearance';

/** The docx library loads here, on demand, so the main bundle stays small. */
export async function renderDocxBlob(cv: CvData, appearance: Appearance): Promise<Blob> {
	const [{ Packer }, { buildCvDocx }, { buildCvView }] = await Promise.all([
		import('docx'),
		import('@/components/shared/docx/build-cv-docx'),
		import('@/utils/build-cv-view'),
	]);
	return Packer.toBlob(buildCvDocx(buildCvView(cv, resolveAppearance(appearance))));
}
