import { describe, expect, it } from 'vitest';

import {
	type CompanyFormValues,
	createEmptyCompany,
	createEmptyPosition,
	findNewestPositionId,
	fromExperienceFormValues,
	type PositionFormValues,
	toExperienceFormValues,
} from './helpers';

const pos = (id: string, start: string, end = ''): PositionFormValues => ({
	...createEmptyPosition(),
	id,
	title: 'Dev',
	start: start as PositionFormValues['start'],
	end: end as PositionFormValues['end'],
});
const co = (...positions: PositionFormValues[]): CompanyFormValues => ({
	...createEmptyCompany(),
	name: 'Acme',
	positions,
});

describe('factories', () => {
	it('creates a position with one empty duty', () => {
		const position = createEmptyPosition();
		expect(position.duties).toHaveLength(1);
		expect(position.duties[0]!.text).toBe('');
	});

	it('creates a company with one empty position', () => {
		expect(createEmptyCompany().positions).toHaveLength(1);
	});
});

describe('findNewestPositionId', () => {
	it('returns the position with the latest start across companies', () => {
		expect(findNewestPositionId([co(pos('a', '2020-04', '2020-11'), pos('b', '2025-12'))])).toBe(
			'b',
		);
		expect(findNewestPositionId([co(pos('a', '2024-01')), co(pos('b', '2021-01'))])).toBe('a');
	});

	it('ignores positions without a start', () => {
		expect(findNewestPositionId([co(pos('a', '')), co(pos('b', '2020-01'))])).toBe('b');
	});

	it('returns null when no position has a start', () => {
		expect(findNewestPositionId([co(pos('a', '')), co()])).toBeNull();
	});

	it('lets the later one in the form win on a tie', () => {
		expect(findNewestPositionId([co(pos('a', '2020-01'), pos('b', '2020-01'))])).toBe('b');
	});
});

describe('form conversion', () => {
	it('maps stored companies to form values with empty strings', () => {
		const values = toExperienceFormValues([
			{
				id: 'c',
				name: 'Acme',
				positions: [
					{ id: 'p', title: 'Dev', start: '2020-04', duties: [{ id: 'd', text: 'Did' }] },
				],
			},
		]);
		expect(values.companies[0]).toMatchObject({ location: '' });
		expect(values.companies[0]!.positions[0]).toMatchObject({ subtitle: '', end: '' });
	});

	it('trims, drops empty optionals and empty duties', () => {
		const result = fromExperienceFormValues({
			companies: [
				co({ ...pos('a', '2020-04'), subtitle: '  ', duties: [{ id: 'd', text: '  ' }] }),
			],
		});
		expect(result[0]!.positions[0]).toMatchObject({
			subtitle: undefined,
			end: undefined,
			duties: [],
		});
		expect(result[0]!.location).toBeUndefined();
	});

	it('trims text and keeps non-empty duties', () => {
		const result = fromExperienceFormValues({
			companies: [
				co({
					...pos('a', '2020-04', '2021-01'),
					title: ' Dev ',
					duties: [{ id: 'd', text: ' Built ' }],
				}),
			],
		});
		expect(result[0]!.positions[0]).toMatchObject({
			title: 'Dev',
			end: '2021-01',
			duties: [{ id: 'd', text: 'Built' }],
		});
	});
});
