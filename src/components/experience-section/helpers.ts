import type { Company, YearMonth } from '@/types';
import { compareYearMonth } from '@/utils/compare-year-month';
import { createId } from '@/utils/create-id';

export interface PositionFormValues {
	id: string;
	title: string;
	subtitle: string;
	start: YearMonth | '';
	end: YearMonth | '';
	duties: { id: string; text: string }[];
}

export interface CompanyFormValues {
	id: string;
	name: string;
	location: string;
	positions: PositionFormValues[];
}

export interface ExperienceFormValues {
	companies: CompanyFormValues[];
}

export function createEmptyPosition(): PositionFormValues {
	return {
		id: createId(),
		title: '',
		subtitle: '',
		start: '',
		end: '',
		duties: [{ id: createId(), text: '' }],
	};
}

export function createEmptyCompany(): CompanyFormValues {
	return {
		id: createId(),
		name: '',
		location: '',
		positions: [createEmptyPosition()],
	};
}

export function toExperienceFormValues(companies: Company[]): ExperienceFormValues {
	return {
		companies: companies.map((company) => ({
			id: company.id,
			name: company.name,
			location: company.location ?? '',
			positions: company.positions.map((position) => ({
				id: position.id,
				title: position.title,
				subtitle: position.subtitle ?? '',
				start: position.start,
				end: position.end ?? '',
				duties: position.duties.map((duty) => ({ ...duty })),
			})),
		})),
	};
}

function emptyToUndefined(value: string): string | undefined {
	const trimmed = value.trim();
	return trimmed === '' ? undefined : trimmed;
}

export function fromExperienceFormValues(values: ExperienceFormValues): Company[] {
	return values.companies.map((company) => ({
		id: company.id,
		name: company.name.trim(),
		location: emptyToUndefined(company.location),
		positions: company.positions.map((position) => ({
			id: position.id,
			title: position.title.trim(),
			subtitle: emptyToUndefined(position.subtitle),
			start: position.start as YearMonth,
			end: position.end === '' ? undefined : position.end,
			duties: position.duties
				.map((duty) => ({ id: duty.id, text: duty.text.trim() }))
				.filter((duty) => duty.text !== ''),
		})),
	}));
}

export function findNewestPositionId(companies: CompanyFormValues[]): string | null {
	let newest: { id: string; start: YearMonth } | null = null;
	for (const company of companies) {
		for (const position of company.positions) {
			if (position.start === '') continue;
			if (newest === null || compareYearMonth(position.start, newest.start) >= 0) {
				newest = { id: position.id, start: position.start };
			}
		}
	}
	return newest?.id ?? null;
}
