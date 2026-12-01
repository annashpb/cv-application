import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { SAMPLE_CV } from '@/test/fixtures/sample-cv';

import { createEmptyCv, DEFAULT_APPEARANCE } from './defaults';
import { useCvStore } from './use-cv-store';

beforeEach(() => {
	localStorage.clear();
	useCvStore.setState(useCvStore.getInitialState(), true);
});
afterEach(() => {
	vi.restoreAllMocks();
});

describe('useCvStore', () => {
	it('setGeneral updates state and writes version 1 under cv-builder', () => {
		useCvStore.getState().setGeneral({ ...createEmptyCv().general, name: 'Hanna' });
		expect(useCvStore.getState().cv.general.name).toBe('Hanna');
		const saved = JSON.parse(localStorage.getItem('cv-builder')!);
		expect(saved.version).toBe(1);
		expect(saved.state.cv.general.name).toBe('Hanna');
	});

	it('setAppearance merges a partial patch', () => {
		useCvStore.getState().setAppearance({ template: 'classic' });
		expect(useCvStore.getState().appearance).toEqual({
			...DEFAULT_APPEARANCE,
			template: 'classic',
		});
	});

	it('resetAll restores defaults', () => {
		useCvStore.getState().setAppearance({ template: 'classic' });
		useCvStore
			.getState()
			.setEducation([{ id: '1', school: 'S', speciality: 'X', start: '2010-09' }]);
		useCvStore.getState().resetAll();
		expect(useCvStore.getState().cv).toEqual(createEmptyCv());
		expect(useCvStore.getState().appearance).toEqual(DEFAULT_APPEARANCE);
	});

	it('rehydrate fills missing nested fields from defaults', async () => {
		localStorage.setItem(
			'cv-builder',
			JSON.stringify({ version: 1, state: { appearance: { template: 'classic' } } }),
		);
		await useCvStore.persist.rehydrate();
		const { appearance, cv } = useCvStore.getState();
		expect(appearance.template).toBe('classic');
		expect(appearance.yearsOnly).toEqual({ previousExperience: false, education: false });
		expect(cv).toEqual(createEmptyCv());
	});

	it('rehydrate replaces arrays instead of merging them', async () => {
		const education = [{ id: 'e1', school: 'S', speciality: 'X', start: '2010-09' }];
		localStorage.setItem(
			'cv-builder',
			JSON.stringify({ version: 1, state: { cv: { education } } }),
		);
		await useCvStore.persist.rehydrate();
		expect(useCvStore.getState().cv.education).toEqual(education);
		expect(useCvStore.getState().cv.experience).toEqual([]);
	});

	it('rehydrate with invalid JSON keeps defaults', async () => {
		localStorage.setItem('cv-builder', '{not json');
		await useCvStore.persist.rehydrate();
		expect(useCvStore.getState().cv).toEqual(createEmptyCv());
		expect(useCvStore.getState().appearance).toEqual(DEFAULT_APPEARANCE);
	});

	it('rehydrate with an unrelated object keeps defaults', async () => {
		localStorage.setItem('cv-builder', JSON.stringify({ foo: 'bar' }));
		await useCvStore.persist.rehydrate();
		expect(useCvStore.getState().cv).toEqual(createEmptyCv());
		expect(useCvStore.getState().appearance).toEqual(DEFAULT_APPEARANCE);
	});

	it('replaceAll replaces cv and appearance and bumps revision', () => {
		const appearance = { ...DEFAULT_APPEARANCE, template: 'classic' as const };
		expect(useCvStore.getState().revision).toBe(0);
		useCvStore.getState().replaceAll({ cv: SAMPLE_CV, appearance });
		expect(useCvStore.getState().cv).toEqual(SAMPLE_CV);
		expect(useCvStore.getState().appearance).toEqual(appearance);
		expect(useCvStore.getState().revision).toBe(1);
		useCvStore.getState().replaceAll({ cv: createEmptyCv(), appearance });
		expect(useCvStore.getState().revision).toBe(2);
	});

	it('does not persist revision', () => {
		useCvStore.getState().replaceAll({ cv: SAMPLE_CV, appearance: DEFAULT_APPEARANCE });
		const saved = JSON.parse(localStorage.getItem('cv-builder')!);
		expect(saved.state).not.toHaveProperty('revision');
	});
});
