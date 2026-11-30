import type { YearMonth } from '@/types';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatYearMonth(value: YearMonth, options: { yearsOnly?: boolean } = {}): string {
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) return '';
  const year = match[1];
  const month = Number(match[2]);
  if (month < 1 || month > 12) return '';
  if (options.yearsOnly) return `${year}`;
  return `${MONTHS[month - 1]} ${year}`;
}
