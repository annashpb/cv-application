import { describe, expect, it } from 'vitest';

import { formatDateRange } from './formatDateRange';

describe('formatDateRange', () => {
  it('uses present for open-ended ranges', () => {
    expect(formatDateRange('2020-04')).toBe('Apr 2020 – present');
  });
  it('joins start and end with an en dash', () => {
    expect(formatDateRange('2020-11', '2025-11')).toBe('Nov 2020 – Nov 2025');
  });
  it('supports years only', () => {
    expect(formatDateRange('2017-01', '2019-06', { yearsOnly: true })).toBe('2017 – 2019');
  });
});
