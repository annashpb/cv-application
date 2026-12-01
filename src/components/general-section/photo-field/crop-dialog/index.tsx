import {
	Box,
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	Slider,
	Typography,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useState } from 'react';
import Cropper, { type Area } from 'react-easy-crop';

import { useInertBackground } from '@/hooks/use-inert-background';

import { getCroppedImage } from './helpers';

type CropDialogProps = {
	open: boolean;
	imageSrc: string;
	onCancel: () => void;
	onConfirm: (dataUrl: string) => void;
};

export function CropDialog({ open, imageSrc, onCancel, onConfirm }: Readonly<CropDialogProps>) {
	useInertBackground(open);
	const theme = useTheme();
	const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));
	const [crop, setCrop] = useState({ x: 0, y: 0 });
	const [zoom, setZoom] = useState(1);
	const [area, setArea] = useState<Area | null>(null);
	const [busy, setBusy] = useState(false);

	const handleConfirm = async () => {
		if (!area) {
			return;
		}
		setBusy(true);
		try {
			onConfirm(await getCroppedImage(imageSrc, area));
		} finally {
			setBusy(false);
		}
	};

	return (
		<Dialog
			open={open}
			onClose={onCancel}
			fullScreen={fullScreen}
			fullWidth
			maxWidth="xs"
			aria-labelledby="crop-dialog-title"
		>
			<DialogTitle id="crop-dialog-title">Crop your photo</DialogTitle>
			<DialogContent>
				<Box sx={{ position: 'relative', width: '100%', height: 300 }}>
					<Cropper
						image={imageSrc}
						crop={crop}
						zoom={zoom}
						aspect={1}
						cropShape="rect"
						onCropChange={setCrop}
						onZoomChange={setZoom}
						onCropComplete={(_, pixels) => setArea(pixels)}
					/>
				</Box>
				<Typography id="crop-zoom-label" variant="body2" sx={{ mt: 2 }}>
					Zoom
				</Typography>
				<Slider
					aria-labelledby="crop-zoom-label"
					min={1}
					max={3}
					step={0.1}
					value={zoom}
					onChange={(_, value) => setZoom(value)}
				/>
			</DialogContent>
			<DialogActions>
				<Button onClick={onCancel}>Cancel</Button>
				<Button variant="contained" onClick={handleConfirm} disabled={!area || busy}>
					Use photo
				</Button>
			</DialogActions>
		</Dialog>
	);
}
