import dayjs, { type Dayjs } from 'dayjs';

import type { YearMonth } from '@/types';

export function toDayjs(value: YearMonth | ''): Dayjs | null {
	if (!value) return null;
	const parsed = dayjs(`${value}-01`);
	return parsed.isValid() ? parsed : null;
}

export function fromDayjs(value: Dayjs | null): YearMonth | '' {
	if (!value || !value.isValid()) return '';
	return value.format('YYYY-MM') as YearMonth;
}
