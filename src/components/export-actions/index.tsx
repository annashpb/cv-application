import { useRef, useState } from 'react';

import { useCvStore, useNotificationStore } from '@/store';
import type { DownloadFormat } from '@/types';
import { createBackup } from '@/utils/create-backup';
import { downloadBlob } from '@/utils/download-blob';
import { makeFileName } from '@/utils/make-file-name';
import { renderDocxBlob } from '@/utils/render-docx-blob';
import { renderPdfBlob } from '@/utils/render-pdf-blob';

import { DownloadMenu } from './download-menu';
import { EXPORT_COPY } from './helpers';

async function buildBlob(format: DownloadFormat): Promise<{ blob: Blob; name: string }> {
	const state = useCvStore.getState();
	const { cv, appearance } = state;
	const name = makeFileName(cv.general.name, format);
	if (format === 'pdf') return { blob: await renderPdfBlob(cv, appearance), name };
	if (format === 'docx') return { blob: await renderDocxBlob(cv, appearance), name };
	const json = JSON.stringify(createBackup(state), null, 2);
	return { blob: new Blob([json], { type: 'application/json' }), name };
}

export function ExportActions() {
	const [busy, setBusy] = useState(false);
	const busyRef = useRef(false);
	const notify = useNotificationStore((s) => s.notify);

	const handleDownload = async (format: DownloadFormat) => {
		if (busyRef.current) return;
		busyRef.current = true;
		setBusy(true);
		try {
			const { blob, name } = await buildBlob(format);
			downloadBlob(blob, name);
		} catch {
			notify(EXPORT_COPY.error, 'error');
		} finally {
			busyRef.current = false;
			setBusy(false);
		}
	};

	return <DownloadMenu busy={busy} onDownload={(format) => void handleDownload(format)} />;
}
