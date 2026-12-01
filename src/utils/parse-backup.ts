import { migrate, persistedStateSchema, STORE_VERSION } from '@/store';
import type { BackupResult } from '@/types';

import { BACKUP_APP_MARKER } from './create-backup';

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function parseBackup(text: string): BackupResult {
	let data: unknown;
	try {
		data = JSON.parse(text);
	} catch {
		return { ok: false, error: 'invalid-json' };
	}
	if (!isRecord(data) || data.app !== BACKUP_APP_MARKER) {
		return { ok: false, error: 'not-a-backup' };
	}
	const { version } = data;
	if (typeof version !== 'number' || !Number.isInteger(version) || version < 1) {
		return { ok: false, error: 'unknown-version' };
	}
	if (version > STORE_VERSION) {
		return { ok: false, error: 'newer-version' };
	}
	try {
		const migrated = migrate({ cv: data.cv, appearance: data.appearance }, version);
		const state = persistedStateSchema.validateSync(migrated, { stripUnknown: true });
		return { ok: true, state };
	} catch (error) {
		console.error('Backup migration failed', error);
		return { ok: false, error: 'invalid-data' };
	}
}
