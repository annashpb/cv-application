import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { visuallyHidden } from '@mui/utils';
import { type ChangeEvent, type DragEvent, useEffect, useRef, useState } from 'react';

import { useInertBackground } from '@/hooks/use-inert-background';
import { useCvStore, useNotificationStore } from '@/store';
import type { BackupErrorCode, PersistedState } from '@/types';
import { isCvEmpty } from '@/utils/is-cv-empty';
import { parseBackup } from '@/utils/parse-backup';

import { ConfirmReplaceDialog } from './confirm-replace-dialog';
import { checkBackupFile, IMPORT_COPY, IMPORT_ERROR_COPY, summarize } from './helpers';
import { DropZone, SummaryList } from './import-dialog.styles';

interface ImportDialogProps {
	open: boolean;
	onClose: () => void;
}

const TITLE_ID = 'import-dialog-title';

export function ImportDialog({ open, onClose }: Readonly<ImportDialogProps>) {
	useInertBackground(open);
	const theme = useTheme();
	const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));
	const inputRef = useRef<HTMLInputElement>(null);
	const [error, setError] = useState<BackupErrorCode | null>(null);
	const [pending, setPending] = useState<PersistedState | null>(null);
	const [confirming, setConfirming] = useState(false);
	const replaceAll = useCvStore((s) => s.replaceAll);
	const notify = useNotificationStore((s) => s.notify);

	const requestRef = useRef(0);

	useEffect(() => {
		// Any read still in flight when the dialog opens or closes is stale.
		requestRef.current += 1;
	}, [open]);

	const reset = () => {
		requestRef.current += 1;
		setError(null);
		setPending(null);
		setConfirming(false);
	};

	const readFile = async (file: File) => {
		const problem = checkBackupFile(file);
		if (problem) {
			setError(problem);
			return;
		}
		const request = ++requestRef.current;
		let text: string;
		try {
			text = await file.text();
		} catch {
			if (request === requestRef.current) setError('invalid-json');
			return;
		}
		if (request !== requestRef.current) return;
		const result = parseBackup(text);
		if (result.ok) {
			setError(null);
			setPending(result.state);
		} else {
			setError(result.error);
		}
	};

	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		event.target.value = '';
		if (file) void readFile(file);
	};

	const handleDrop = (event: DragEvent<HTMLDivElement>) => {
		event.preventDefault();
		const file = event.dataTransfer.files[0];
		if (file) void readFile(file);
	};

	const apply = () => {
		if (!pending) return;
		replaceAll(pending);
		notify(IMPORT_COPY.success);
		setConfirming(false);
		onClose();
	};

	const handleImport = () => {
		if (isCvEmpty(useCvStore.getState().cv)) apply();
		else setConfirming(true);
	};

	const summary = pending ? summarize(pending) : null;

	return (
		<>
			<Dialog
				open={open}
				onClose={onClose}
				slotProps={{ transition: { onExited: reset } }}
				fullScreen={fullScreen}
				fullWidth
				maxWidth="sm"
				aria-labelledby={TITLE_ID}
			>
				<DialogTitle id={TITLE_ID}>{IMPORT_COPY.title}</DialogTitle>
				{summary ? (
					<>
						<DialogContent>
							<SummaryList>
								<Typography component="dt" variant="h6">
									{summary.name}
								</Typography>
								<Typography component="dd" sx={{ m: 0 }}>
									{summary.jobTitle}
								</Typography>
								<Typography component="dd" color="text.secondary" sx={{ m: 0 }}>
									{summary.counts}
								</Typography>
							</SummaryList>
						</DialogContent>
						<DialogActions>
							<Button onClick={onClose}>{IMPORT_COPY.cancel}</Button>
							<Button variant="contained" onClick={handleImport}>
								{IMPORT_COPY.confirmImport}
							</Button>
						</DialogActions>
					</>
				) : (
					<>
						<DialogContent>
							<DialogContentText>{IMPORT_COPY.intro}</DialogContentText>
							<DropZone onDragOver={(event) => event.preventDefault()} onDrop={handleDrop}>
								<Typography>{IMPORT_COPY.drop}</Typography>
								<Button variant="outlined" onClick={() => inputRef.current?.click()}>
									{IMPORT_COPY.choose}
								</Button>
								<input
									ref={inputRef}
									type="file"
									accept=".json,application/json"
									aria-label="Backup file"
									tabIndex={-1}
									style={visuallyHidden}
									onChange={handleChange}
								/>
							</DropZone>
							{error && (
								<Alert severity="error" sx={{ mt: 2 }}>
									{IMPORT_ERROR_COPY[error]}
								</Alert>
							)}
						</DialogContent>
						<DialogActions>
							<Button onClick={onClose}>{IMPORT_COPY.cancel}</Button>
						</DialogActions>
					</>
				)}
			</Dialog>
			<ConfirmReplaceDialog
				open={confirming}
				onCancel={() => setConfirming(false)}
				onConfirm={apply}
			/>
		</>
	);
}
