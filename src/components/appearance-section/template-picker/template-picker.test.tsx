import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { getPalette } from '@/theme/palettes';
import type { TemplateId } from '@/types';

import { TemplatePicker } from './index';

const setup = (value: TemplateId, onChange = vi.fn()) => {
	render(
		<TemplatePicker
			value={value}
			onChange={onChange}
			palette={getPalette('ocean')}
			photoShape="circle"
			photoPosition="left"
		/>,
	);
	return onChange;
};

describe('TemplatePicker', () => {
	it('shows three named options in order', () => {
		setup('classic');
		expect(screen.getByRole('group', { name: 'Template' })).toBeTruthy();
		const radios = screen.getAllByRole('radio');
		expect(radios.map((r) => r.getAttribute('value'))).toEqual(['classic', 'material', 'fancy']);
		expect(screen.getByRole('radio', { name: /Classic/ })).toBeTruthy();
		expect(screen.getByRole('radio', { name: /Material/ })).toBeTruthy();
		expect(screen.getByRole('radio', { name: /Fancy/ })).toBeTruthy();
	});

	it('marks the value as checked and reports changes', async () => {
		const onChange = setup('fancy');
		const fancy = screen.getByRole<HTMLInputElement>('radio', {
			name: /Fancy/,
		});
		expect(fancy.checked).toBe(true);
		await userEvent.click(screen.getByRole('radio', { name: /Classic/ }));
		expect(onChange).toHaveBeenCalledWith('classic');
	});

	it('passes palette to the schematics', () => {
		setup('classic');
		const fancy = screen.getByRole('radio', { name: /Fancy/ }).closest('label');
		const sidebar = fancy?.querySelector('[data-part="sidebar"]');
		expect(sidebar?.getAttribute('fill')).toBe(getPalette('ocean').tint);
	});
});
