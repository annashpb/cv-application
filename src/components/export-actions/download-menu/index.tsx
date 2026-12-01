import ArrowDropDown from '@mui/icons-material/ArrowDropDown';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import type { Theme } from '@mui/material/styles';
import { useState } from 'react';

import type { DownloadFormat } from '@/types';

import { EXPORT_COPY } from '../helpers';

interface DownloadMenuProps {
	busy: boolean;
	onDownload: (format: DownloadFormat) => void;
}

// `aria-disabled` alone has no styling in MUI, so the busy look is added here.
const busySx = (theme: Theme) => ({
	'&[aria-disabled="true"]': {
		opacity: theme.palette.action.disabledOpacity,
		cursor: 'progress',
	},
});

const FORMATS: readonly DownloadFormat[] = ['pdf', 'docx', 'json'];

export function DownloadMenu({ busy, onDownload }: Readonly<DownloadMenuProps>) {
	const [anchor, setAnchor] = useState<HTMLElement | null>(null);
	const open = anchor !== null && !busy;

	const pick = (format: DownloadFormat) => {
		setAnchor(null);
		onDownload(format);
	};

	// Buttons stay enabled (only aria-disabled) so keyboard focus is never lost while busy.
	const downloadPdf = () => {
		if (!busy) onDownload('pdf');
	};
	const openMenu = (element: HTMLElement) => {
		if (!busy) setAnchor(element);
	};

	return (
		<>
			<ButtonGroup variant="contained" aria-label={EXPORT_COPY.downloadGroup}>
				<Button aria-disabled={busy} sx={busySx} onClick={downloadPdf}>
					{busy ? EXPORT_COPY.preparing : EXPORT_COPY.download}
				</Button>
				<Button
					size="small"
					aria-disabled={busy}
					sx={busySx}
					aria-label={EXPORT_COPY.moreFormats}
					aria-haspopup="menu"
					aria-expanded={open}
					onClick={(event) => openMenu(event.currentTarget)}
				>
					<ArrowDropDown />
				</Button>
			</ButtonGroup>
			<Menu anchorEl={anchor} open={open} onClose={() => setAnchor(null)}>
				{FORMATS.map((format) => (
					<MenuItem key={format} onClick={() => pick(format)}>
						{EXPORT_COPY[format]}
					</MenuItem>
				))}
			</Menu>
		</>
	);
}
