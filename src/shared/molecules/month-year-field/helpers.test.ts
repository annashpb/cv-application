import dayjs from 'dayjs';
import { describe, expect, it } from 'vitest';

import { fromDayjs, toDayjs } from './helpers';

describe('month-year helpers', () => {
	it('converts YearMonth to Dayjs', () => {
		expect(toDayjs('2025-12')?.format('YYYY-MM')).toBe('2025-12');
		expect(toDayjs('')).toBeNull();
	});

	it('converts Dayjs to YearMonth', () => {
		expect(fromDayjs(dayjs('2020-04-15'))).toBe('2020-04');
		expect(fromDayjs(null)).toBe('');
		expect(fromDayjs(dayjs('nope'))).toBe('');
	});
});
