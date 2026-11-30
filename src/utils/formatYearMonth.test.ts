import { describe, expect, it } from 'vitest';

import type { YearMonth } from '@/types';

import { formatYearMonth } from './formatYearMonth';

describe('formatYearMonth', () => {
  it('formats month and year', () => {
    expect(formatYearMonth('2025-12')).toBe('Dec 2025');
  });
  it('formats years only', () => {
    expect(formatYearMonth('2020-04', { yearsOnly: true })).toBe('2020');
  });
  it('returns empty string for malformed values', () => {
    expect(formatYearMonth('2020-13' as YearMonth)).toBe('');
    expect(formatYearMonth('garbage' as YearMonth)).toBe('');
  });
});
