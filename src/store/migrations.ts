import type { Appearance, CvData } from '@/types';

export const STORE_VERSION = 1;

export interface PersistedState {
  cv: CvData;
  appearance: Appearance;
}

/** Bump STORE_VERSION and add a branch here whenever the persisted shape changes. */
export function migrate(persisted: unknown, fromVersion: number): PersistedState {
  void fromVersion;
  return persisted as PersistedState;
}
