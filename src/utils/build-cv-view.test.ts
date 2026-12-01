import { describe, expect, it } from 'vitest';

import { createEmptyCv } from '@/store';
import { DEFAULT_APPEARANCE } from '@/store/defaults';
import { SAMPLE_CV } from '@/test/fixtures/sample-cv';
import type { Appearance, CvData } from '@/types';

import { buildCvView } from './build-cv-view';

const withCv = (patch: Partial<CvData>): CvData => ({ ...createEmptyCv(), ...patch });

describe('buildCvView', () => {
	it('omits empty sections', () => {
		const view = buildCvView(createEmptyCv(), DEFAULT_APPEARANCE);
		expect(view.skills).toEqual([]);
		expect(view.strengths).toEqual([]);
		expect(view.languages).toEqual([]);
		expect(view.experience).toEqual([]);
		expect(view.previousExperience).toEqual([]);
		expect(view.education).toEqual([]);
		expect(view.about).toEqual([]);
		expect(view.extra).toEqual([]);
	});

	it('derives company dates and flags the open position', () => {
		const cv = withCv({
			experience: [
				{
					id: 'c',
					name: 'A',
					positions: [
						{ id: 'p1', title: 'X', start: '2019-03', end: '2020-01', duties: [] },
						{ id: 'p2', title: 'Y', start: '2020-02', duties: [] },
					],
				},
			],
		});
		const [company] = buildCvView(cv, DEFAULT_APPEARANCE).experience;
		expect(company?.dates).toBe('Mar 2019 – present');
		expect(company?.positions.map((p) => [p.title, p.current])).toEqual([
			['Y', true],
			['X', false],
		]);
	});

	it('sorts companies, positions, jobs and education newest first', () => {
		const view = buildCvView(
			withCv({
				experience: [
					{
						id: 'old',
						name: 'Old',
						positions: [
							{ id: 'a', title: 'a', start: '2010-01', end: '2011-01', duties: [] },
							{ id: 'b', title: 'b', start: '2012-01', end: '2013-01', duties: [] },
						],
					},
					{
						id: 'new',
						name: 'New',
						positions: [{ id: 'c', title: 'c', start: '2015-01', duties: [] }],
					},
				],
				previousExperience: [
					{ id: '1', company: 'P1', title: 't', start: '2000-01', end: '2001-01' },
					{ id: '2', company: 'P2', title: 't', start: '2002-01', end: '2003-01' },
					{ id: '3', company: 'P3', title: 't', start: '2002-01', end: '2004-01' },
				],
				education: [
					{ id: 'e1', school: 'S1', speciality: 's', start: '2000-09', end: '2004-06' },
					{ id: 'e2', school: 'S2', speciality: 's', start: '2005-09' },
					{ id: 'e3', school: 'S3', speciality: 's', start: '2005-09', end: '2008-06' },
				],
			}),
			DEFAULT_APPEARANCE,
		);
		expect(view.experience.map((c) => c.name)).toEqual(['New', 'Old']);
		expect(view.experience[1]?.positions.map((p) => p.title)).toEqual(['b', 'a']);
		expect(view.previousExperience.map((j) => j.company)).toEqual(['P3', 'P2', 'P1']);
		expect(view.education.map((e) => e.school)).toEqual(['S2', 'S3', 'S1']);
	});

	it('applies years-only per section', () => {
		const appearance: Appearance = {
			...DEFAULT_APPEARANCE,
			yearsOnly: { previousExperience: false, education: true },
		};
		const view = buildCvView(SAMPLE_CV, appearance);
		expect(view.education[0]?.dates).toBe('2010 – 2015');
		expect(view.previousExperience[0]?.dates).toBe('Jun 2014 – Dec 2014');
	});

	it('formats languages', () => {
		expect(buildCvView(SAMPLE_CV, DEFAULT_APPEARANCE).languages).toEqual([
			{ label: 'English — C1 (IELTS 7.5)' },
			{ label: 'Ukrainian — Native' },
		]);
	});

	it('builds contacts in order with hrefs', () => {
		const view = buildCvView(SAMPLE_CV, DEFAULT_APPEARANCE);
		expect(view.header.contacts).toEqual([
			{ label: 'anna@example.com', href: 'mailto:anna@example.com' },
			{ label: '+380 50 123 4567' },
			{
				label: 'linkedin.com/in/anna-shliakhova',
				href: 'https://linkedin.com/in/anna-shliakhova',
			},
			{ label: 'Kyiv, Ukraine' },
		]);
	});

	it('skips blank contacts and strips www from the LinkedIn label', () => {
		const cv = withCv({
			general: {
				...createEmptyCv().general,
				email: ' ',
				phone: '  ',
				linkedinUrl: 'http://www.linkedin.com/in/x',
			},
		});
		expect(buildCvView(cv, DEFAULT_APPEARANCE).header.contacts).toEqual([
			{ label: 'linkedin.com/in/x', href: 'http://www.linkedin.com/in/x' },
		]);
	});

	it('omits the LinkedIn href for unsafe schemes', () => {
		for (const linkedinUrl of ['javascript:alert(1)', 'data:text/html,x', 'vbscript:x']) {
			const cv = withCv({
				general: { ...createEmptyCv().general, email: '', linkedinUrl },
			});
			const [contact] = buildCvView(cv, DEFAULT_APPEARANCE).header.contacts;
			expect(contact).toBeDefined();
			expect(contact).not.toHaveProperty('href');
		}
	});

	it('omits photos that are not PNG or JPEG data URLs', () => {
		const build = (photo: string) =>
			buildCvView(withCv({ general: { ...createEmptyCv().general, photo } }), DEFAULT_APPEARANCE)
				.header;
		expect(build('https://example.com/a.png')).not.toHaveProperty('photo');
		expect(build('data:image/svg+xml;base64,AAAA')).not.toHaveProperty('photo');
		expect(build('data:image/png;base64,AAAA')).toHaveProperty('photo');
		expect(build('data:image/jpeg;base64,AAAA')).toHaveProperty('photo');
	});

	it('builds grouped skills, dropping blank labels and empty groups', () => {
		const cv = withCv({
			indicators: {
				...createEmptyCv().indicators,
				technicalMode: 'grouped',
				technicalGroups: [
					{ id: 'g1', name: 'A', skills: [{ id: '1', label: ' ', highlighted: true }] },
					{
						id: 'g2',
						name: 'B',
						skills: [
							{ id: '2', label: 'TS', highlighted: true },
							{ id: '3', label: '', highlighted: false },
						],
					},
				],
				softSkills: [
					{ id: 's', label: 'Talk' },
					{ id: 't', label: ' ' },
				],
			},
		});
		const view = buildCvView(cv, DEFAULT_APPEARANCE);
		expect(view.skills).toEqual([{ name: 'B', items: [{ label: 'TS', highlighted: true }] }]);
		expect(view.strengths).toEqual(['Talk']);
	});

	it('omits the name key for a blank-named group', () => {
		const cv = withCv({
			indicators: {
				...createEmptyCv().indicators,
				technicalMode: 'grouped',
				technicalGroups: [
					{ id: 'g', name: '  ', skills: [{ id: '1', label: 'Go', highlighted: false }] },
				],
			},
		});
		const [group] = buildCvView(cv, DEFAULT_APPEARANCE).skills;
		expect(group).toEqual({ items: [{ label: 'Go', highlighted: false }] });
		expect(group).not.toHaveProperty('name');
	});

	it('uses one unnamed group in plain mode', () => {
		const cv = withCv({
			indicators: {
				...createEmptyCv().indicators,
				technicalMode: 'plain',
				technicalSkills: [{ id: '1', label: 'Go', highlighted: false }],
			},
		});
		expect(buildCvView(cv, DEFAULT_APPEARANCE).skills).toEqual([
			{ items: [{ label: 'Go', highlighted: false }] },
		]);
	});

	it('falls back to defaults for unknown appearance', () => {
		const view = buildCvView(SAMPLE_CV, {
			...DEFAULT_APPEARANCE,
			paletteId: 'mint' as Appearance['paletteId'],
		});
		expect(view.palette.id).toBe('indigo');
		expect(view.appearance.paletteId).toBe('indigo');
	});

	it('parses about and extra into rich nodes', () => {
		const view = buildCvView(SAMPLE_CV, DEFAULT_APPEARANCE);
		expect(view.about[0]?.type).toBe('paragraph');
		expect(view.extra.map((n) => n.type)).toEqual(['paragraph', 'list']);
	});
});
