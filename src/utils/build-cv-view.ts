import { getPalette } from '@/theme/palettes';
import type {
	Appearance,
	Company,
	CvData,
	CvView,
	CvViewCompany,
	CvViewContact,
	CvViewSkillGroup,
	Language,
	Position,
	YearMonth,
} from '@/types';

import { compareYearMonth } from './compare-year-month';
import { formatDateRange } from './format-date-range';
import { isSafeHref } from './is-safe-href';
import { parseRichText } from './parse-rich-text';
import { resolveAppearance } from './resolve-appearance';

const OPEN_END: YearMonth = '9999-12';
const SAFE_PHOTO = /^data:image\/(png|jpe?g);base64,/i;

interface Dated {
	start: YearMonth;
	end?: YearMonth;
}

// Newest first: later start, then later end (an open end counts as newest).
function compareNewestFirst(a: Dated, b: Dated): number {
	return (
		compareYearMonth(b.start, a.start) || compareYearMonth(b.end ?? OPEN_END, a.end ?? OPEN_END)
	);
}

function buildContacts(general: CvData['general']): CvViewContact[] {
	const email = general.email.trim();
	const phone = general.phone?.trim();
	const linkedin = general.linkedinUrl?.trim();
	const location = general.location?.trim();
	const contacts: CvViewContact[] = [];
	if (email) contacts.push({ label: email, href: `mailto:${email}` });
	if (phone) contacts.push({ label: phone });
	if (linkedin) {
		const label = linkedin.replace(/^https?:\/\/(www\.)?/i, '');
		contacts.push(isSafeHref(linkedin) ? { label, href: linkedin } : { label });
	}
	if (location) contacts.push({ label: location });
	return contacts;
}

function buildSkills(indicators: CvData['indicators']): CvViewSkillGroup[] {
	const keep = (skills: { label: string; highlighted: boolean }[]) =>
		skills
			.filter((skill) => skill.label.trim())
			.map((skill) => ({ label: skill.label.trim(), highlighted: skill.highlighted }));

	if (indicators.technicalMode === 'plain') {
		const items = keep(indicators.technicalSkills);
		return items.length > 0 ? [{ items }] : [];
	}
	return indicators.technicalGroups
		.map((group) => {
			const name = group.name.trim();
			return { ...(name ? { name } : {}), items: keep(group.skills) };
		})
		.filter((group) => group.items.length > 0);
}

function languageLabel({ language, level, note }: Language): string {
	const base = `${language.trim()} — ${level}`;
	const trimmedNote = note?.trim();
	return trimmedNote ? `${base} (${trimmedNote})` : base;
}

function buildCompany(company: Company): { view: CvViewCompany; newest: Dated } {
	const positions = [...company.positions].sort(compareNewestFirst);
	const earliest = positions.reduce<YearMonth | undefined>(
		(min, p) => (!min || compareYearMonth(p.start, min) < 0 ? p.start : min),
		undefined,
	);
	const open = positions.some((p) => !p.end);
	const latestEnd = positions.reduce<YearMonth | undefined>(
		(max, p) => (p.end && (!max || compareYearMonth(p.end, max) > 0) ? p.end : max),
		undefined,
	);
	const location = company.location?.trim();
	return {
		view: {
			name: company.name,
			...(location ? { location } : {}),
			dates: earliest ? formatDateRange(earliest, open ? undefined : latestEnd) : '',
			positions: positions.map(buildPosition),
		},
		newest: positions[0] ?? { start: '0000-01' },
	};
}

function buildPosition(position: Position) {
	const subtitle = position.subtitle?.trim();
	return {
		title: position.title,
		...(subtitle ? { subtitle } : {}),
		dates: formatDateRange(position.start, position.end),
		current: !position.end,
		duties: position.duties.map((duty) => duty.text.trim()).filter(Boolean),
	};
}

export function buildCvView(cv: CvData, appearance: Appearance): CvView {
	const resolved = resolveAppearance(appearance);
	const { general, indicators } = cv;
	const { yearsOnly } = resolved;

	const experience = cv.experience
		.map(buildCompany)
		.sort((a, b) => compareNewestFirst(a.newest, b.newest))
		.map((entry) => entry.view);

	return {
		appearance: resolved,
		palette: getPalette(resolved.paletteId),
		header: {
			name: general.name,
			jobTitle: general.jobTitle,
			...(general.photo && SAFE_PHOTO.test(general.photo) ? { photo: general.photo } : {}),
			contacts: buildContacts(general),
		},
		about: parseRichText(general.about),
		extra: parseRichText(general.extra),
		skills: buildSkills(indicators),
		strengths: indicators.softSkills.map((s) => s.label.trim()).filter(Boolean),
		languages: indicators.languages
			.filter((l) => l.language.trim())
			.map((l) => ({ label: languageLabel(l) })),
		experience,
		previousExperience: [...cv.previousExperience].sort(compareNewestFirst).map((job) => ({
			company: job.company,
			title: job.title,
			dates: formatDateRange(job.start, job.end, { yearsOnly: yearsOnly.previousExperience }),
		})),
		education: [...cv.education].sort(compareNewestFirst).map((item) => ({
			school: item.school,
			speciality: item.speciality,
			dates: formatDateRange(item.start, item.end, { yearsOnly: yearsOnly.education }),
		})),
	};
}
