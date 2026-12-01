import { act, fireEvent, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { DEFAULT_APPEARANCE, useCvStore, useNotificationStore } from '@/store';
import { SAMPLE_CV } from '@/test/fixtures/sample-cv';
import { renderWithProviders } from '@/test/render-with-providers';
import { createBackup } from '@/utils/create-backup';
import { downloadBlob } from '@/utils/download-blob';
import { renderDocxBlob } from '@/utils/render-docx-blob';
import { renderPdfBlob } from '@/utils/render-pdf-blob';

import { ExportActions } from '.';
import { EXPORT_COPY } from './helpers';

vi.mock('@/utils/render-pdf-blob', () => ({ renderPdfBlob: vi.fn() }));
vi.mock('@/utils/render-docx-blob', () => ({ renderDocxBlob: vi.fn() }));
vi.mock('@/utils/download-blob', () => ({ downloadBlob: vi.fn() }));

const pdfMock = vi.mocked(renderPdfBlob);
const docxMock = vi.mocked(renderDocxBlob);
const downloadMock = vi.mocked(downloadBlob);

function setName(name: string) {
	act(() => useCvStore.getState().setGeneral({ ...useCvStore.getState().cv.general, name }));
}

function pickFormat(label: string) {
	fireEvent.click(screen.getByRole('button', { name: EXPORT_COPY.moreFormats }));
	fireEvent.click(screen.getByRole('menuitem', { name: label }));
}

describe('ExportActions', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		act(() => useCvStore.getState().replaceAll({ cv: SAMPLE_CV, appearance: DEFAULT_APPEARANCE }));
		act(() => useNotificationStore.getState().close());
	});

	it('downloads a JSON backup named after the CV', async () => {
		renderWithProviders(<ExportActions />);
		pickFormat(EXPORT_COPY.json);
		await waitFor(() => expect(downloadMock).toHaveBeenCalledTimes(1));
		const [blob, name] = downloadMock.mock.calls[0] as [Blob, string];
		expect(name).toBe('CV_Anna_Shliakhova.json');
		expect(JSON.parse(await blob.text())).toEqual(createBackup(useCvStore.getState()));
	});

	it('downloads a PDF with the file name from the store', async () => {
		setName('Ann Lee');
		const blob = new Blob(['pdf']);
		pdfMock.mockResolvedValue(blob);
		renderWithProviders(<ExportActions />);
		fireEvent.click(screen.getByRole('button', { name: EXPORT_COPY.download }));
		await waitFor(() => expect(downloadMock).toHaveBeenCalledWith(blob, 'CV_Ann_Lee.pdf'));
	});

	it('marks the buttons aria-disabled while a file is being prepared', () => {
		docxMock.mockReturnValue(new Promise(() => {}));
		renderWithProviders(<ExportActions />);
		pickFormat(EXPORT_COPY.docx);
		const main = screen.getByRole('button', { name: EXPORT_COPY.preparing });
		expect(main).toHaveAttribute('aria-disabled', 'true');
		fireEvent.click(main);
		expect(pdfMock).not.toHaveBeenCalled();
	});

	it('shows an error and re-enables the button when DOCX fails', async () => {
		docxMock.mockRejectedValue(new Error('boom'));
		renderWithProviders(<ExportActions />);
		pickFormat(EXPORT_COPY.docx);
		await waitFor(() =>
			expect(useNotificationStore.getState().notification?.message).toBe(EXPORT_COPY.error),
		);
		expect(screen.getByRole('button', { name: EXPORT_COPY.download })).toBeEnabled();
		expect(downloadMock).not.toHaveBeenCalled();
	});
});
