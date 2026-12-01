import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { DatesOptions } from './index';

describe('DatesOptions', () => {
	it('toggles one date flag and keeps the other', async () => {
		const onChange = vi.fn();
		render(
			<DatesOptions
				yearsOnly={{ previousExperience: false, education: true }}
				onChange={onChange}
			/>,
		);
		await userEvent.click(
			screen.getByRole('checkbox', { name: 'Years only in Previous experience' }),
		);
		expect(onChange).toHaveBeenCalledWith({ previousExperience: true, education: true });
	});

	it('toggles education and keeps previous experience', async () => {
		const onChange = vi.fn();
		render(
			<DatesOptions
				yearsOnly={{ previousExperience: true, education: true }}
				onChange={onChange}
			/>,
		);
		await userEvent.click(screen.getByRole('checkbox', { name: 'Years only in Education' }));
		expect(onChange).toHaveBeenCalledWith({ previousExperience: true, education: false });
	});

	it('describes the group with the helper text', () => {
		render(
			<DatesOptions
				yearsOnly={{ previousExperience: false, education: false }}
				onChange={vi.fn()}
			/>,
		);
		expect(screen.getByRole('group', { name: 'Dates' })).toHaveAccessibleDescription(
			'For example 2019 – 2021 instead of Apr 2019 – Nov 2021.',
		);
	});
});
