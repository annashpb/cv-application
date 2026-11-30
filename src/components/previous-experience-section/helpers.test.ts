import { describe, expect, it } from 'vitest';

import type { PreviousJob } from '@/types';

import { fromPreviousExperienceFormValues, toPreviousExperienceFormValues } from './helpers';

describe('previous experience helpers', () => {
	it('round-trips and trims', () => {
		const jobs: PreviousJob[] = [
			{ id: 'j1', company: 'Acme', title: 'Dev', start: '2019-01', end: '2020-02' },
		];
		const form = toPreviousExperienceFormValues(jobs);
		expect(form.jobs).toEqual(jobs);
		form.jobs[0]!.company = '  Beta ';
		expect(fromPreviousExperienceFormValues(form)[0]?.company).toBe('Beta');
	});
});
