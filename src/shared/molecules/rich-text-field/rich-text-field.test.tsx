import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useForm, useWatch } from 'react-hook-form';
import { describe, expect, it, vi } from 'vitest';

import { renderWithProviders } from '@/test/render-with-providers';

import { RichTextField } from './index';

type Values = { about: string };

function Harness({
	initial = '<p>Hello <strong>world</strong></p>',
}: Readonly<{ initial?: string }>) {
	const { control } = useForm<Values>({ defaultValues: { about: initial } });
	const current = useWatch({ control, name: 'about' });
	return (
		<>
			<RichTextField name="about" control={control} label="Profile / About" helperText="Hint" />
			<output data-testid="value">{current}</output>
		</>
	);
}

describe('RichTextField', () => {
	it('renders the initial value and an accessible toolbar', () => {
		renderWithProviders(<Harness />);
		expect(screen.getByRole('toolbar', { name: 'Profile / About formatting' })).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Bold' })).toBeInTheDocument();
		expect(screen.getByText('world').tagName).toBe('STRONG');
		expect(screen.getByRole('textbox', { name: 'Profile / About' })).toBeInTheDocument();
	});

	it('writes typed text to the form and stores an empty doc as an empty string', async () => {
		const user = userEvent.setup();
		renderWithProviders(<Harness initial="" />);
		await user.click(screen.getByRole('textbox', { name: 'Profile / About' }));
		await user.keyboard('Hi');
		expect(screen.getByTestId('value')).toHaveTextContent('<p>Hi</p>');
		await user.keyboard('{Backspace}{Backspace}');
		expect(screen.getByTestId('value')).toBeEmptyDOMElement();
	});

	it('toggles bold with aria-pressed', async () => {
		const user = userEvent.setup();
		renderWithProviders(<Harness initial="" />);
		await user.click(screen.getByRole('textbox', { name: 'Profile / About' }));
		const bold = screen.getByRole('button', { name: 'Bold' });
		expect(bold).toHaveAttribute('aria-pressed', 'false');
		await user.click(bold);
		expect(bold).toHaveAttribute('aria-pressed', 'true');
	});

	it('sets a link from the prompt', async () => {
		const user = userEvent.setup();
		vi.spyOn(window, 'prompt').mockReturnValue('https://example.com');
		renderWithProviders(<Harness initial="<p>site</p>" />);
		await user.click(screen.getByRole('textbox', { name: 'Profile / About' }));
		await user.keyboard('{Control>}a{/Control}');
		await user.click(screen.getByRole('button', { name: 'Link' }));
		expect(screen.getByTestId('value')).toHaveTextContent('href="https://example.com"');
	});
});
