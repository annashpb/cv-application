import type { YearMonth } from '@/types';

import { formatYearMonth } from './formatYearMonth';

export function formatDateRange(
  start: YearMonth,
  end?: YearMonth,
  options: { yearsOnly?: boolean } = {},
): string {
  const from = formatYearMonth(start, options);
  const to = end ? formatYearMonth(end, options) : 'present';
  return [from, to].filter(Boolean).join(' – ');
}
