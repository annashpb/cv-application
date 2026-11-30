import { describe, expect, it } from 'vitest';

import { compareYearMonth } from './compareYearMonth';

describe('compareYearMonth', () => {
  it('orders year-months', () => {
    expect(compareYearMonth('2020-04', '2020-11')).toBeLessThan(0);
    expect(compareYearMonth('2021-01', '2020-12')).toBeGreaterThan(0);
    expect(compareYearMonth('2020-04', '2020-04')).toBe(0);
  });
});
