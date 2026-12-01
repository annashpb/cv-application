import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { EXPORT_COPY } from '../helpers';
import { DownloadMenu } from '.';

describe('DownloadMenu', () => {
	it('main button downloads a PDF', () => {
		const onDownload = vi.fn();
		render(<DownloadMenu busy={false} onDownload={onDownload} />);
		fireEvent.click(screen.getByRole('button', { name: EXPORT_COPY.download }));
		expect(onDownload).toHaveBeenCalledWith('pdf');
	});

	it('opens the menu by keyboard and picks DOCX', async () => {
		const user = userEvent.setup();
		const onDownload = vi.fn();
		render(<DownloadMenu busy={false} onDownload={onDownload} />);
		const trigger = screen.getByRole('button', { name: EXPORT_COPY.moreFormats });
		expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
		expect(trigger).toHaveAttribute('aria-expanded', 'false');
		trigger.focus();
		await user.keyboard('{Enter}');
		expect(await screen.findAllByRole('menuitem')).toHaveLength(3);
		fireEvent.click(screen.getByRole('menuitem', { name: EXPORT_COPY.docx }));
		expect(onDownload).toHaveBeenCalledWith('docx');
		await vi.waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
	});

	it('is aria-disabled and says Preparing while busy, ignoring clicks', () => {
		const onDownload = vi.fn();
		render(<DownloadMenu busy onDownload={onDownload} />);
		const main = screen.getByRole('button', { name: EXPORT_COPY.preparing });
		const more = screen.getByRole('button', { name: EXPORT_COPY.moreFormats });
		expect(main).toHaveAttribute('aria-disabled', 'true');
		expect(more).toHaveAttribute('aria-disabled', 'true');
		fireEvent.click(main);
		fireEvent.click(more);
		expect(onDownload).not.toHaveBeenCalled();
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('returns focus to the more-formats button after a menu pick', async () => {
		const user = userEvent.setup();
		render(<DownloadMenu busy={false} onDownload={vi.fn()} />);
		const trigger = screen.getByRole('button', { name: EXPORT_COPY.moreFormats });
		trigger.focus();
		await user.keyboard('{Enter}');
		await user.click(await screen.findByRole('menuitem', { name: EXPORT_COPY.json }));
		await vi.waitFor(() => expect(trigger).toHaveFocus());
	});

	it('keeps focus on Download PDF after Enter while busy', async () => {
		const user = userEvent.setup();
		const Harness = () => {
			const [busy, setBusy] = useState(false);
			return <DownloadMenu busy={busy} onDownload={() => setBusy(true)} />;
		};
		render(<Harness />);
		screen.getByRole('button', { name: EXPORT_COPY.download }).focus();
		await user.keyboard('{Enter}');
		const main = await screen.findByRole('button', { name: EXPORT_COPY.preparing });
		expect(main).toHaveFocus();
	});
});
