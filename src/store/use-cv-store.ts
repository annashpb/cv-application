import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type {
	Appearance,
	Company,
	CvData,
	Education,
	General,
	Indicators,
	PreviousJob,
} from '@/types';

import { createEmptyCv, DEFAULT_APPEARANCE } from './defaults';
import { migrate, type PersistedState, STORE_VERSION } from './migrations';
import { safeLocalStorage, STORAGE_KEY } from './storage';

interface CvActions {
	setGeneral: (v: General) => void;
	setIndicators: (v: Indicators) => void;
	setExperience: (v: Company[]) => void;
	setPreviousExperience: (v: PreviousJob[]) => void;
	setEducation: (v: Education[]) => void;
	setAppearance: (patch: Partial<Appearance>) => void;
	resetAll: () => void;
	replaceAll: (state: PersistedState) => void;
}

interface CvRuntime {
	/** Bumped by replaceAll so section forms re-initialise. Not persisted. */
	revision: number;
}

export type CvStore = PersistedState & CvRuntime & CvActions;

function isPlainObject(v: unknown): v is Record<string, unknown> {
	return typeof v === 'object' && v !== null && !Array.isArray(v);
}

/** Objects merge recursively; arrays and primitives from `persisted` replace defaults. */
function deepMerge<T>(defaults: T, persisted: unknown): T {
	if (!isPlainObject(defaults) || !isPlainObject(persisted)) {
		return (persisted === undefined ? defaults : persisted) as T;
	}
	const result: Record<string, unknown> = { ...defaults };
	for (const [key, value] of Object.entries(persisted)) {
		result[key] = key in defaults ? deepMerge(defaults[key], value) : value;
	}
	return result as T;
}

export const useCvStore = create<CvStore>()(
	persist(
		(set) => ({
			cv: createEmptyCv(),
			appearance: DEFAULT_APPEARANCE,
			revision: 0,
			setGeneral: (general) => set((s) => ({ cv: { ...s.cv, general } })),
			setIndicators: (indicators) => set((s) => ({ cv: { ...s.cv, indicators } })),
			setExperience: (experience) => set((s) => ({ cv: { ...s.cv, experience } })),
			setPreviousExperience: (previousExperience) =>
				set((s) => ({ cv: { ...s.cv, previousExperience } })),
			setEducation: (education) => set((s) => ({ cv: { ...s.cv, education } })),
			setAppearance: (patch) => set((s) => ({ appearance: { ...s.appearance, ...patch } })),
			resetAll: () => set({ cv: createEmptyCv(), appearance: DEFAULT_APPEARANCE }),
			replaceAll: ({ cv, appearance }) =>
				set((s) => ({ cv, appearance, revision: s.revision + 1 })),
		}),
		{
			name: STORAGE_KEY,
			version: STORE_VERSION,
			storage: createJSONStorage(() => safeLocalStorage),
			partialize: ({ cv, appearance }): PersistedState => ({ cv, appearance }),
			migrate,
			merge: (persisted, current) => {
				if (!isPlainObject(persisted)) return current;
				return {
					...current,
					cv: deepMerge<CvData>(createEmptyCv(), persisted.cv),
					appearance: deepMerge<Appearance>(DEFAULT_APPEARANCE, persisted.appearance),
				};
			},
		},
	),
);
