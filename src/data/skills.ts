import type { Localized } from '../i18n';

export type SkillGroup = { label: Localized; items: (Localized | string)[] };

export const skills: SkillGroup[] = [
  {
    label: { it: 'Software' },
    items: [{ it: 'App desktop e mobile' }, 'Python'],
  },
  {
    label: { it: 'Embedded' },
    items: ['Firmware', 'Linux embedded', 'Yocto Project'],
  },
  {
    label: { it: 'Ricerca' },
    items: [{ it: 'Sensori indossabili' }, { it: 'Biosegnali (ECG)' }, 'IoT'],
  },
  {
    label: { it: 'Lingue e altro' },
    items: ['Italiano', { it: 'English (professionale)' }, 'Public speaking'],
  },
];
