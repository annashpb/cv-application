import type { BackupErrorCode, PersistedState } from '@/types';

export const MAX_IMPORT_BYTES = 1024 * 1024;

export function checkBackupFile(file: File): BackupErrorCode | null {
	const isJson = file.name.toLowerCase().endsWith('.json') || file.type === 'application/json';
	if (!isJson) return 'not-json-file';
	if (file.size > MAX_IMPORT_BYTES) return 'too-large';
	return null;
}

export const IMPORT_ERROR_COPY: Record<BackupErrorCode, string> = {
	'not-json-file': 'Choose a .json file.',
	'too-large': 'The file is larger than 1 MB.',
	'invalid-json': "This file isn't valid JSON.",
	'not-a-backup': "This isn't a CV Builder backup.",
	'newer-version': 'This backup comes from a newer version of CV Builder.',
	'unknown-version': 'This backup has an unknown version.',
	'invalid-data': 'The CV data in this file is damaged or incomplete.',
};

export const IMPORT_COPY = {
	title: 'Import a backup',
	intro: 'Choose a CV Builder .json backup (up to 1 MB).',
	drop: 'Drop the file here, or',
	choose: 'Choose file',
	cancel: 'Cancel',
	confirmImport: 'Import',
	unnamed: 'Unnamed CV',
	success: 'Backup imported.',
} as const;

function plural(count: number, one: string, many: string): string {
	return `${count} ${count === 1 ? one : many}`;
}

export function summarize(state: PersistedState): {
	name: string;
	jobTitle: string;
	counts: string;
} {
	const { general, experience, education } = state.cv;
	return {
		name: general.name.trim() === '' ? IMPORT_COPY.unnamed : general.name,
		jobTitle: general.jobTitle,
		counts: [
			plural(experience.length, 'company', 'companies'),
			plural(education.length, 'education item', 'education items'),
		].join(' · '),
	};
}

export const CONFIRM_REPLACE_COPY = {
	title: 'Replace your current CV?',
	body: "Everything you've entered will be overwritten by the imported file. This can't be undone.",
	cancel: 'Cancel',
	replace: 'Replace',
} as const;
