import type { YearMonth } from '@/types';

import { compareYearMonth } from './compare-year-month';

export function isEndOnOrAfterStart(
	start: YearMonth | '' | undefined,
	end: YearMonth | '' | undefined,
): boolean {
	if (!start || !end) return true;
	return compareYearMonth(end, start) >= 0;
}
