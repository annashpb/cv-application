import type { YearMonth } from '@/types';

export function compareYearMonth(a: YearMonth, b: YearMonth): number {
	return a.localeCompare(b);
}
