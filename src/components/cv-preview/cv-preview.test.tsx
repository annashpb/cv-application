import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { createEmptyCv, DEFAULT_APPEARANCE, useCvStore } from '@/store';
import { renderPdfBlob } from '@/utils/render-pdf-blob';

import { CvPreview } from '.';
import { drawFirstPage } from './helpers';

vi.mock('./helpers', async (orig) => ({
	...(await orig<typeof import('./helpers')>()),
	drawFirstPage: vi.fn(),
}));

vi.mock('@/utils/render-pdf-blob', () => ({ renderPdfBlob: vi.fn() }));

const renderMock = vi.mocked(renderPdfBlob);
const drawMock = vi.mocked(drawFirstPage);

function setName(name: string) {
	const { general } = useCvStore.getState().cv;
	act(() => useCvStore.getState().setGeneral({ ...general, name }));
}

async function advance(ms: number) {
	await act(async () => {
		await vi.advanceTimersByTimeAsync(ms);
	});
}

describe('CvPreview', () => {
	let counter = 0;
	const revoke = vi.fn();

	beforeEach(() => {
		vi.useFakeTimers();
		counter = 0;
		revoke.mockClear();
		renderMock.mockReset();
		drawMock.mockReset();
		renderMock.mockImplementation(async () => new Blob(['pdf']));
		drawMock.mockResolvedValue({ pageCount: 1 });
		URL.createObjectURL = vi.fn(() => `blob:preview-${++counter}`);
		URL.revokeObjectURL = revoke;
		useCvStore.setState({ cv: createEmptyCv(), appearance: DEFAULT_APPEARANCE });
	});
	afterEach(() => vi.useRealTimers());

	it('shows the hint while the name is empty', async () => {
		render(<CvPreview />);
		await advance(1000);
		expect(screen.getByRole('heading', { level: 2, name: 'Preview' })).toBeInTheDocument();
		expect(screen.getByText('Add your name in General to see your CV here.')).toBeInTheDocument();
		expect(renderMock).not.toHaveBeenCalled();
	});

	it('builds once 500 ms after the last change', async () => {
		render(<CvPreview />);
		setName('Han');
		await advance(200);
		setName('Hanna');
		await advance(499);
		expect(renderMock).not.toHaveBeenCalled();
		await advance(1);
		expect(renderMock).toHaveBeenCalledTimes(1);
	});

	it('keeps only the newest result', async () => {
		const resolvers: Array<(b: Blob) => void> = [];
		renderMock.mockImplementation(() => new Promise<Blob>((r) => resolvers.push(r)));
		render(<CvPreview />);
		setName('A');
		await advance(500);
		setName('AB');
		await advance(500);
		expect(resolvers).toHaveLength(2);
		await act(async () => resolvers[1]?.(new Blob(['2'])));
		expect(screen.getByRole('link', { name: 'Open the full PDF in a new tab' })).toHaveAttribute(
			'href',
			'blob:preview-1',
		);
		await act(async () => resolvers[0]?.(new Blob(['1'])));
		expect(screen.getByRole('link')).toHaveAttribute('href', 'blob:preview-1');
		expect(URL.createObjectURL).toHaveBeenCalledTimes(1);
	});

	it('revokes the replaced URL', async () => {
		render(<CvPreview />);
		setName('A');
		await advance(500);
		setName('AB');
		await advance(500);
		expect(screen.getByRole('link')).toHaveAttribute('href', 'blob:preview-2');
		expect(revoke).toHaveBeenCalledWith('blob:preview-1');
	});

	it('clears the stale file when the content is emptied and redraws when it returns', async () => {
		const blob = new Blob(['same']);
		renderMock.mockImplementation(async () => blob);
		render(<CvPreview />);
		setName('Hanna');
		await advance(500);
		expect(screen.getByRole('link')).toBeInTheDocument();
		expect(drawMock).toHaveBeenCalledTimes(1);
		setName('');
		await advance(500);
		expect(screen.queryByRole('link')).not.toBeInTheDocument();
		expect(revoke).toHaveBeenCalledWith('blob:preview-1');
		setName('Hanna');
		await advance(500);
		expect(screen.getByRole('link')).toBeInTheDocument();
		expect(drawMock).toHaveBeenCalledTimes(2);
	});

	it('links to the PDF and shows the page count', async () => {
		drawMock.mockResolvedValue({ pageCount: 2 });
		render(<CvPreview />);
		setName('Hanna');
		await advance(500);
		const link = screen.getByRole('link', { name: 'Open the full PDF in a new tab' });
		expect(link).toHaveAttribute('target', '_blank');
		expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
		expect(screen.getByText('Page 1 of 2')).toBeInTheDocument();
	});

	it('shows the error text when building fails', async () => {
		renderMock.mockRejectedValue(new Error('boom'));
		render(<CvPreview />);
		setName('Hanna');
		await advance(500);
		expect(
			screen.getByText(
				"Couldn't build the preview. Your data is safe; try changing something or reload.",
			),
		).toBeInTheDocument();
	});

	it('shows the error text when drawing fails', async () => {
		drawMock.mockRejectedValue(new Error('draw failed'));
		render(<CvPreview />);
		setName('Hanna');
		await advance(500);
		expect(
			screen.getByText(
				"Couldn't build the preview. Your data is safe; try changing something or reload.",
			),
		).toBeInTheDocument();
	});

	it('aborts the previous draw when a new blob arrives and shows only the new page count', async () => {
		const draws: Array<{ signal: AbortSignal; resolve: (v: { pageCount: number }) => void }> = [];
		drawMock.mockImplementation(
			(_blob, _canvas, _width, signal) =>
				new Promise((resolve, reject) => {
					draws.push({ signal, resolve });
					signal.addEventListener('abort', () => reject(new Error('cancelled')));
				}),
		);
		render(<CvPreview />);
		setName('A');
		await advance(500);
		setName('AB');
		await advance(500);
		expect(draws).toHaveLength(2);
		expect(draws[0]?.signal.aborted).toBe(true);
		expect(draws[1]?.signal.aborted).toBe(false);
		await act(async () => draws[1]?.resolve({ pageCount: 3 }));
		expect(screen.getByText('Page 1 of 3')).toBeInTheDocument();
		expect(screen.queryByText(/Couldn't build the preview/)).not.toBeInTheDocument();
	});
});
