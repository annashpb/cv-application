import { DEFAULT_PALETTE_ID } from '@/theme/palettes';
import type { Appearance, CvData } from '@/types';

export function createEmptyCv(): CvData {
  return {
    general: { name: '', jobTitle: '', email: '', about: '', extra: '' },
    indicators: {
      technicalMode: 'plain',
      technicalSkills: [],
      technicalGroups: [],
      softSkills: [],
      languages: [],
    },
    experience: [],
    previousExperience: [],
    education: [],
  };
}

export const DEFAULT_APPEARANCE: Appearance = {
  template: 'fancy',
  paletteId: DEFAULT_PALETTE_ID,
  photoShape: 'circle',
  photoPosition: 'right',
  yearsOnly: { previousExperience: false, education: false },
};
