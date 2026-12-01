import { describe, expect, it } from 'vitest';

import { STORE_VERSION } from '@/store';
import { SAMPLE_CV } from '@/test/fixtures/sample-cv';
import type { Appearance } from '@/types';

import { createBackup } from './create-backup';

const appearance: Appearance = {
	template: 'classic',
	paletteId: 'claret',
	photoShape: 'square',
	photoPosition: 'left',
	yearsOnly: { previousExperience: true, education: true },
};

describe('createBackup', () => {
	it('wraps the state with the app marker and store version', () => {
		const backup = createBackup({ cv: SAMPLE_CV, appearance });
		expect(backup.app).toBe('cv-builder');
		expect(backup.version).toBe(STORE_VERSION);
		expect(backup.cv).toBe(SAMPLE_CV);
		expect(backup.appearance).toBe(appearance);
	});
});
