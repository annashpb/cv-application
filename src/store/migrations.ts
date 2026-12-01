import type { PersistedState } from '@/types';

export type { PersistedState };

export const STORE_VERSION = 1;

/** Bump STORE_VERSION and add a branch here whenever the persisted shape changes. */
export function migrate(persisted: unknown, fromVersion: number): PersistedState {
	void fromVersion;
	return persisted as PersistedState;
}
