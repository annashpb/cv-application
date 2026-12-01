import { act, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { createEmptyCv, DEFAULT_APPEARANCE, useCvStore, useNotificationStore } from '@/store';
import { SAMPLE_CV } from '@/test/fixtures/sample-cv';
import { renderWithProviders } from '@/test/render-with-providers';
import type { PersistedState } from '@/types';
import { createBackup } from '@/utils/create-backup';

import { ImportDialog } from '.';
import { MAX_IMPORT_BYTES } from './helpers';

const BACKUP_STATE: PersistedState = {
	cv: { ...SAMPLE_CV, general: { ...SAMPLE_CV.general, name: 'Backup Person' } },
	appearance: DEFAULT_APPEARANCE,
};

function backupFile(state: PersistedState = BACKUP_STATE) {
	return new File([JSON.stringify(createBackup(state))], 'backup.json', {
		type: 'application/json',
	});
}

async function upload(file: File) {
	await userEvent.upload(screen.getByLabelText('Backup file'), file);
}

function setup() {
	const onClose = vi.fn();
	renderWithProviders(<ImportDialog open onClose={onClose} />);
	return onClose;
}

describe('ImportDialog', () => {
	beforeEach(() => {
		act(() => useCvStore.getState().replaceAll({ cv: SAMPLE_CV, appearance: DEFAULT_APPEARANCE }));
		act(() => useNotificationStore.getState().close());
	});

	it('confirms before replacing a non-empty CV', async () => {
		const onClose = setup();
		const revision = useCvStore.getState().revision;
		await upload(backupFile());
		expect(await screen.findByText('Backup Person')).toBeInTheDocument();
		expect(screen.getByText(/companies/)).toBeInTheDocument();
		await userEvent.click(screen.getByRole('button', { name: 'Import' }));
		await userEvent.click(await screen.findByRole('button', { name: 'Replace' }));
		expect(useCvStore.getState().cv).toEqual(BACKUP_STATE.cv);
		expect(useCvStore.getState().revision).toBe(revision + 1);
		expect(useNotificationStore.getState().notification?.message).toBe('Backup imported.');
		expect(onClose).toHaveBeenCalled();
	});

	it('skips the confirmation when the CV is empty', async () => {
		act(() =>
			useCvStore.getState().replaceAll({ cv: createEmptyCv(), appearance: DEFAULT_APPEARANCE }),
		);
		const onClose = setup();
		await upload(backupFile());
		await userEvent.click(await screen.findByRole('button', { name: 'Import' }));
		expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
		expect(useCvStore.getState().cv).toEqual(BACKUP_STATE.cv);
		expect(useNotificationStore.getState().notification?.message).toBe('Backup imported.');
		expect(onClose).toHaveBeenCalled();
	});

	it('leaves the store unchanged when the confirmation is cancelled', async () => {
		setup();
		await upload(backupFile());
		await userEvent.click(await screen.findByRole('button', { name: 'Import' }));
		const confirm = await screen.findByRole('alertdialog');
		await userEvent.click(within(confirm).getByRole('button', { name: 'Cancel' }));
		expect(useCvStore.getState().cv).toEqual(SAMPLE_CV);
	});

	it('shows an error for invalid JSON', async () => {
		setup();
		await upload(new File(['{nope'], 'bad.json', { type: 'application/json' }));
		expect(await screen.findByRole('alert')).toHaveTextContent("This file isn't valid JSON.");
		expect(useCvStore.getState().cv).toEqual(SAMPLE_CV);
	});

	it('rejects files over 1 MB', async () => {
		setup();
		await upload(new File([new Uint8Array(MAX_IMPORT_BYTES + 1)], 'big.json'));
		await waitFor(() =>
			expect(screen.getByRole('alert')).toHaveTextContent('The file is larger than 1 MB.'),
		);
	});

	it('keeps the hidden input out of the tab order', async () => {
		setup();
		await userEvent.click(screen.getByRole('button', { name: 'Choose file' }));
		await userEvent.tab();
		expect(screen.getByLabelText('Backup file')).not.toHaveFocus();
		expect(screen.getByLabelText('Backup file')).toHaveAttribute('tabindex', '-1');
	});

	it('shows an error when the file cannot be read', async () => {
		setup();
		const file = new File(['{}'], 'broken.json', { type: 'application/json' });
		Object.defineProperty(file, 'text', { value: () => Promise.reject(new Error('nope')) });
		await upload(file);
		expect(await screen.findByRole('alert')).toHaveTextContent("This file isn't valid JSON.");
	});

	it('ignores a read that finishes after the dialog closed', async () => {
		const onClose = vi.fn();
		const { rerender } = renderWithProviders(<ImportDialog open onClose={onClose} />);
		let resolve: (value: string) => void = () => {};
		const file = new File(['x'], 'slow.json', { type: 'application/json' });
		Object.defineProperty(file, 'text', {
			value: () => new Promise<string>((r) => (resolve = r)),
		});
		await upload(file);
		rerender(<ImportDialog open={false} onClose={onClose} />);
		await act(async () => resolve(JSON.stringify(createBackup(BACKUP_STATE))));
		rerender(<ImportDialog open onClose={onClose} />);
		expect(screen.queryByText('Backup Person')).not.toBeInTheDocument();
		expect(screen.getByLabelText('Backup file')).toBeInTheDocument();
	});

	it('shows the pick step again after reopening', async () => {
		const onClose = vi.fn();
		const { rerender } = renderWithProviders(<ImportDialog open onClose={onClose} />);
		await upload(backupFile());
		expect(await screen.findByText('Backup Person')).toBeInTheDocument();
		rerender(<ImportDialog open={false} onClose={onClose} />);
		await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
		rerender(<ImportDialog open onClose={onClose} />);
		expect(await screen.findByLabelText('Backup file')).toBeInTheDocument();
		expect(screen.queryByText('Backup Person')).not.toBeInTheDocument();
	});
});
