import type { StateStorage } from 'zustand/middleware';

export const STORAGE_KEY = 'cv-builder';
export const STORAGE_ERROR_EVENT = 'cv-storage-error';

function reportError(error: unknown): void {
  window.dispatchEvent(new CustomEvent(STORAGE_ERROR_EVENT, { detail: error }));
}

export const safeLocalStorage: StateStorage = {
  getItem: (name) => {
    try {
      return localStorage.getItem(name);
    } catch (error) {
      reportError(error);
      return null;
    }
  },
  setItem: (name, value) => {
    try {
      localStorage.setItem(name, value);
    } catch (error) {
      reportError(error);
    }
  },
  removeItem: (name) => {
    try {
      localStorage.removeItem(name);
    } catch (error) {
      reportError(error);
    }
  },
};
