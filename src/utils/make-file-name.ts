import type { DownloadFormat } from '@/types';

// eslint-disable-next-line no-control-regex
const FORBIDDEN = /[\\/:*?"<>|\u0000-\u001f\u007f]/g;

export function makeFileName(name: string, ext: DownloadFormat): string {
	const clean = name.trim().replace(FORBIDDEN, '').replace(/\s+/g, '_');
	return clean ? `CV_${clean}.${ext}` : `CV.${ext}`;
}
