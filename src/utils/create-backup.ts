import { STORE_VERSION } from '@/store';
import type { CvBackup, PersistedState } from '@/types';

export const BACKUP_APP_MARKER = 'cv-builder';

export function createBackup(state: PersistedState): CvBackup {
	return {
		app: BACKUP_APP_MARKER,
		version: STORE_VERSION,
		cv: state.cv,
		appearance: state.appearance,
	};
}
