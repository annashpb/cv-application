import { useEffect, useRef, useState } from 'react';

import { SectionHeading } from '@/components/shared/atoms/section-heading';
import { useCvStore } from '@/store';

import { CanvasFrame, EmptyHint, PageCounter, PreviewLink, StatusText } from './cv-preview.styles';
import { drawFirstPage, formatPageCounter, PREVIEW_COPY } from './helpers';
import { type PreviewStatus, usePdfPreview } from './use-pdf-preview';

const FALLBACK_WIDTH = 600;

function statusText(status: PreviewStatus): string {
	if (status === 'loading') return PREVIEW_COPY.loading;
	if (status === 'error') return PREVIEW_COPY.error;
	return '';
}

export function CvPreview() {
	const cv = useCvStore((s) => s.cv);
	const appearance = useCvStore((s) => s.appearance);
	const { url, blob, status: baseStatus } = usePdfPreview(cv, appearance);
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const [pageCount, setPageCount] = useState<number>();
	const [failedBlob, setFailedBlob] = useState<Blob>();

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!blob || !canvas) return;
		const controller = new AbortController();
		const width = canvas.parentElement?.clientWidth || FALLBACK_WIDTH;
		drawFirstPage(blob, canvas, width, controller.signal).then(
			({ pageCount: count }) => {
				if (!controller.signal.aborted) setPageCount(count);
			},
			() => {
				// A cancelled draw is expected when a newer blob arrives; anything else is an error.
				if (!controller.signal.aborted) setFailedBlob(blob);
			},
		);
		return () => controller.abort();
	}, [blob]);

	const status = blob && failedBlob === blob && baseStatus !== 'error' ? 'error' : baseStatus;

	return (
		<>
			<SectionHeading id="preview-title" title={PREVIEW_COPY.title} />
			{status === 'empty' ? <EmptyHint>{PREVIEW_COPY.empty}</EmptyHint> : null}
			{url ? (
				<PreviewLink
					href={url}
					target="_blank"
					rel="noopener noreferrer"
					aria-label={PREVIEW_COPY.linkLabel}
				>
					<CanvasFrame>
						<canvas ref={canvasRef} aria-hidden="true" />
					</CanvasFrame>
				</PreviewLink>
			) : null}
			{url && pageCount ? <PageCounter>{formatPageCounter(pageCount)}</PageCounter> : null}
			<StatusText role="status" aria-live="polite" data-error={status === 'error'}>
				{statusText(status)}
			</StatusText>
		</>
	);
}
