import { render, type RenderResult } from '@testing-library/react';
import type { ReactElement } from 'react';

import { AppProviders } from '@/app/app-providers';

export function renderWithProviders(ui: ReactElement): RenderResult {
	return render(ui, { wrapper: AppProviders });
}
