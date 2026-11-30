import type { Education, YearMonth } from '@/types';
import { createId } from '@/utils/create-id';

export interface EducationItemFormValues {
	id: string;
	school: string;
	speciality: string;
	start: YearMonth | '';
	end: YearMonth | '';
}

export interface EducationFormValues {
	items: EducationItemFormValues[];
}

export function createEmptyEducation(): EducationItemFormValues {
	return { id: createId(), school: '', speciality: '', start: '', end: '' };
}

export function toEducationFormValues(items: Education[]): EducationFormValues {
	return {
		items: items.map((item) => ({
			id: item.id,
			school: item.school,
			speciality: item.speciality,
			start: item.start,
			end: item.end ?? '',
		})),
	};
}

export function fromEducationFormValues(values: EducationFormValues): Education[] {
	return values.items.map((item) => ({
		id: item.id,
		school: item.school.trim(),
		speciality: item.speciality.trim(),
		start: item.start as YearMonth,
		end: item.end === '' ? undefined : item.end,
	}));
}
