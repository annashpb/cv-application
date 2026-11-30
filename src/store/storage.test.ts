import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { createEmptyCv } from './defaults';
import { safeLocalStorage, STORAGE_ERROR_EVENT } from './storage';
import { useCvStore } from './useCvStore';

beforeEach(() => {
  localStorage.clear();
  useCvStore.setState(useCvStore.getInitialState(), true);
});
afterEach(() => {
  vi.restoreAllMocks();
});

describe('safeLocalStorage', () => {
  it('setItem failure does not throw and dispatches cv-storage-error', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('full', 'QuotaExceededError');
    });
    const handler = vi.fn();
    window.addEventListener('cv-storage-error', handler);
    expect(() =>
      useCvStore.getState().setGeneral({ ...createEmptyCv().general, name: 'X' }),
    ).not.toThrow();
    expect(useCvStore.getState().cv.general.name).toBe('X');
    expect(handler).toHaveBeenCalledOnce();
    window.removeEventListener('cv-storage-error', handler);
  });

  it('getItem failure returns null and dispatches the error event', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('denied');
    });
    const handler = vi.fn();
    window.addEventListener(STORAGE_ERROR_EVENT, handler);
    expect(safeLocalStorage.getItem('cv-builder')).toBeNull();
    expect(handler).toHaveBeenCalledOnce();
    window.removeEventListener(STORAGE_ERROR_EVENT, handler);
  });

  it('removeItem failure does not throw', () => {
    vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
      throw new Error('denied');
    });
    expect(() => safeLocalStorage.removeItem('cv-builder')).not.toThrow();
  });
});
