import type { CvData } from '@/types';

export const SAMPLE_CV: CvData = {
	general: {
		name: 'Anna Shliakhova',
		jobTitle: 'Senior Frontend Engineer',
		email: 'anna@example.com',
		phone: '+380 50 123 4567',
		location: 'Kyiv, Ukraine',
		linkedinUrl: 'https://linkedin.com/in/anna-shliakhova',
		about:
			'<p>Frontend engineer with <strong>8 years</strong> of experience building <em>accessible</em> web apps.</p>',
		extra:
			'<p>Open to <strong>remote</strong> roles. Portfolio: <a href="https://example.com/portfolio">example.com/portfolio</a></p><ul><li>Mentoring</li><li>Public speaking</li></ul>',
	},
	indicators: {
		technicalMode: 'grouped',
		technicalSkills: [],
		technicalGroups: [
			{
				id: 'g1',
				name: 'Languages',
				skills: [
					{ id: 's1', label: 'TypeScript', highlighted: true },
					{ id: 's2', label: 'JavaScript', highlighted: false },
				],
			},
			{
				id: 'g2',
				name: 'Frameworks',
				skills: [
					{ id: 's3', label: 'React', highlighted: true },
					{ id: 's4', label: 'Redux', highlighted: false },
					{ id: 's5', label: 'Next.js', highlighted: false },
				],
			},
		],
		softSkills: [
			{ id: 'ss1', label: 'Communication' },
			{ id: 'ss2', label: 'Mentoring' },
			{ id: 'ss3', label: 'Ownership' },
			{ id: 'ss4', label: 'Curiosity' },
			{ id: 'ss5', label: 'Collaboration' },
		],
		languages: [
			{ id: 'l1', language: 'English', level: 'C1', note: 'IELTS 7.5' },
			{ id: 'l2', language: 'Ukrainian', level: 'Native' },
		],
	},
	experience: [
		{
			id: 'c1',
			name: 'Acme Corp',
			location: 'Remote',
			positions: [
				{
					id: 'p1',
					title: 'Senior Frontend Engineer',
					subtitle: 'Billing platform · React, TypeScript',
					start: '2022-03',
					duties: [
						{ id: 'd1', text: 'Led the migration to a design system.' },
						{ id: 'd2', text: 'Cut bundle size by 40%.' },
					],
				},
				{
					id: 'p2',
					title: 'Frontend Engineer',
					start: '2019-03',
					end: '2022-02',
					duties: [{ id: 'd3', text: 'Built the customer dashboard.' }],
				},
			],
		},
		{
			id: 'c2',
			name: 'Globex',
			location: 'Kyiv',
			positions: [
				{
					id: 'p3',
					title: 'Frontend Developer',
					start: '2016-06',
					end: '2019-02',
					duties: [{ id: 'd4', text: 'Maintained the marketing site.' }],
				},
				{
					id: 'p4',
					title: 'Junior Developer',
					start: '2015-01',
					end: '2016-05',
					duties: [{ id: 'd5', text: 'Fixed bugs and wrote tests.' }],
				},
			],
		},
	],
	previousExperience: [
		{ id: 'j1', company: 'Initech', title: 'Intern', start: '2014-06', end: '2014-12' },
		{ id: 'j2', company: 'Hooli', title: 'Support Engineer', start: '2014-01', end: '2014-05' },
	],
	education: [
		{
			id: 'e1',
			school: 'Kyiv Polytechnic Institute',
			speciality: 'Computer Science',
			start: '2010-09',
			end: '2015-06',
		},
	],
};

export const SAMPLE_CV_CYRILLIC: CvData = {
	...SAMPLE_CV,
	general: { ...SAMPLE_CV.general, name: 'Ганна Шляхова', jobTitle: 'Фронтенд-розробниця' },
	experience: [
		{
			id: 'c1',
			name: 'Компанія',
			positions: [
				{
					id: 'p1',
					title: 'Розробниця',
					start: '2020-01',
					duties: [{ id: 'd1', text: 'Розробка інтерфейсів та підтримка продукту.' }],
				},
			],
		},
	],
};
