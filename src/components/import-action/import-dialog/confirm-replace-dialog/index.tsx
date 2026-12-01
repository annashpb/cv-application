import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

import { CONFIRM_REPLACE_COPY } from '../helpers';

interface ConfirmReplaceDialogProps {
	open: boolean;
	onCancel: () => void;
	onConfirm: () => void;
}

export function ConfirmReplaceDialog({
	open,
	onCancel,
	onConfirm,
}: Readonly<ConfirmReplaceDialogProps>) {
	return (
		<Dialog
			open={open}
			onClose={onCancel}
			role="alertdialog"
			aria-labelledby="confirm-replace-title"
			aria-describedby="confirm-replace-body"
		>
			<DialogTitle id="confirm-replace-title">{CONFIRM_REPLACE_COPY.title}</DialogTitle>
			<DialogContent>
				<DialogContentText id="confirm-replace-body">{CONFIRM_REPLACE_COPY.body}</DialogContentText>
			</DialogContent>
			<DialogActions>
				<Button onClick={onCancel}>{CONFIRM_REPLACE_COPY.cancel}</Button>
				<Button color="error" variant="contained" onClick={onConfirm}>
					{CONFIRM_REPLACE_COPY.replace}
				</Button>
			</DialogActions>
		</Dialog>
	);
}
