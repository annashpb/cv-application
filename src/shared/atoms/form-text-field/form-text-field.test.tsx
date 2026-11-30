import { yupResolver } from '@hookform/resolvers/yup';
import { fireEvent, screen, waitFor } from '@testing-library/react';
import { useForm } from 'react-hook-form';
import { describe, expect, it } from 'vitest';
import { object, string } from 'yup';

import { renderWithProviders } from '@/test/render-with-providers';

import { FormTextField } from '.';

interface Values {
	name: string;
}

const schema = object({ name: string().required('Full name is required') });

function Harness() {
	const { control, handleSubmit } = useForm<Values>({
		defaultValues: { name: '' },
		resolver: yupResolver(schema),
	});
	return (
		<form noValidate onSubmit={handleSubmit(() => undefined)}>
			<FormTextField<Values> name="name" control={control} label="Full name" required />
			<button type="submit">Go</button>
		</form>
	);
}

describe('FormTextField', () => {
	it('shows the resolver error and marks the input invalid', async () => {
		renderWithProviders(<Harness />);
		fireEvent.click(screen.getByRole('button', { name: 'Go' }));
		await waitFor(() => expect(screen.getByText('Full name is required')).toBeInTheDocument());
		expect(screen.getByLabelText(/Full name/)).toHaveAttribute('aria-invalid', 'true');
	});

	it('focuses the invalid input on submit', async () => {
		renderWithProviders(<Harness />);
		fireEvent.click(screen.getByRole('button', { name: 'Go' }));
		await waitFor(() => expect(screen.getByLabelText(/Full name/)).toHaveFocus());
	});
});
