import FileUploadOutlined from '@mui/icons-material/FileUploadOutlined';
import Button from '@mui/material/Button';
import { useState } from 'react';

import { IMPORT_ACTION_COPY } from './helpers';
import { Hint, Wrapper } from './import-action.styles';
import { ImportDialog } from './import-dialog';

export function ImportAction() {
	const [open, setOpen] = useState(false);
	return (
		<Wrapper>
			<Hint id="import-hint">{IMPORT_ACTION_COPY.hint}</Hint>
			<Button
				variant="outlined"
				startIcon={<FileUploadOutlined />}
				aria-describedby="import-hint"
				onClick={() => setOpen(true)}
			>
				{IMPORT_ACTION_COPY.button}
			</Button>
			<ImportDialog open={open} onClose={() => setOpen(false)} />
		</Wrapper>
	);
}
