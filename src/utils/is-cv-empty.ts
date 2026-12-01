import type { CvData } from '@/types';

/** True when no general text and no list items have been entered. Ignores `technicalMode`. */
export function isCvEmpty(cv: CvData): boolean {
	const generalEmpty = Object.values(cv.general).every(
		(value) => typeof value !== 'string' || value.trim() === '',
	);
	const { technicalSkills, technicalGroups, softSkills, languages } = cv.indicators;
	return (
		generalEmpty &&
		[
			technicalSkills,
			technicalGroups,
			softSkills,
			languages,
			cv.experience,
			cv.previousExperience,
			cv.education,
		].every((list) => list.length === 0)
	);
}
