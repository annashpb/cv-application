import type { PreviousJob, YearMonth } from '@/types';
import { createId } from '@/utils/create-id';

export interface PreviousJobFormValues {
	id: string;
	company: string;
	title: string;
	start: YearMonth | '';
	end: YearMonth | '';
}

export interface PreviousExperienceFormValues {
	jobs: PreviousJobFormValues[];
}

export function createEmptyPreviousJob(): PreviousJobFormValues {
	return { id: createId(), company: '', title: '', start: '', end: '' };
}

export function toPreviousExperienceFormValues(jobs: PreviousJob[]): PreviousExperienceFormValues {
	return { jobs: jobs.map((job) => ({ ...job })) };
}

export function fromPreviousExperienceFormValues(
	values: PreviousExperienceFormValues,
): PreviousJob[] {
	return values.jobs.map((job) => ({
		id: job.id,
		company: job.company.trim(),
		title: job.title.trim(),
		start: job.start as YearMonth,
		end: job.end as YearMonth,
	}));
}
