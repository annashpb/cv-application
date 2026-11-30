import 'dayjs/locale/en-gb';

import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import type { ReactNode } from 'react';

import { theme } from '@/theme/theme';

export function AppProviders({ children }: Readonly<{ children: ReactNode }>) {
	return (
		<ThemeProvider theme={theme}>
			<CssBaseline />
			<LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="en-gb">
				{children}
			</LocalizationProvider>
		</ThemeProvider>
	);
}
