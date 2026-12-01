import { useEffect, useRef, useState } from 'react';

import { useDebouncedValue } from '@/hooks/use-debounced-value';
import type { Appearance, CvData } from '@/types';
import { renderPdfBlob } from '@/utils/render-pdf-blob';

import { hasPreviewContent, PREVIEW_DEBOUNCE_MS } from './helpers';

export type PreviewStatus = 'empty' | 'loading' | 'ready' | 'error';

interface PdfPreview {
	url?: string;
	blob?: Blob;
	status: PreviewStatus;
}

interface Outcome {
	cv: CvData;
	appearance: Appearance;
	failed: boolean;
}

export function usePdfPreview(cv: CvData, appearance: Appearance): PdfPreview {
	const debouncedCv = useDebouncedValue(cv, PREVIEW_DEBOUNCE_MS);
	const debouncedAppearance = useDebouncedValue(appearance, PREVIEW_DEBOUNCE_MS);
	const [file, setFile] = useState<{ url: string; blob: Blob }>();
	const [outcome, setOutcome] = useState<Outcome>();
	const urlRef = useRef<string>(undefined);
	const enabled = hasPreviewContent(debouncedCv);

	useEffect(() => {
		if (!enabled) {
			// Release the stale file so no old link lingers after the content is cleared.
			if (urlRef.current) URL.revokeObjectURL(urlRef.current);
			urlRef.current = undefined;
			return;
		}
		// Only the newest request may update state; older results are dropped.
		let stale = false;
		renderPdfBlob(debouncedCv, debouncedAppearance).then(
			(blob) => {
				if (stale) return;
				const url = URL.createObjectURL(blob);
				if (urlRef.current) URL.revokeObjectURL(urlRef.current);
				urlRef.current = url;
				setFile({ url, blob });
				setOutcome({ cv: debouncedCv, appearance: debouncedAppearance, failed: false });
			},
			() => {
				if (!stale) setOutcome({ cv: debouncedCv, appearance: debouncedAppearance, failed: true });
			},
		);
		return () => {
			stale = true;
		};
	}, [enabled, debouncedCv, debouncedAppearance]);

	useEffect(
		() => () => {
			if (urlRef.current) URL.revokeObjectURL(urlRef.current);
		},
		[],
	);

	if (!enabled) {
		// Reset during render so returning content always draws afresh, even for an identical blob.
		if (file || outcome) {
			setFile(undefined);
			setOutcome(undefined);
		}
		return { status: 'empty' };
	}
	const settled = outcome?.cv === debouncedCv && outcome.appearance === debouncedAppearance;
	if (!settled) return { ...file, status: 'loading' };
	return { ...file, status: outcome.failed ? 'error' : 'ready' };
}
