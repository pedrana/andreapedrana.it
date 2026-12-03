import type { Localized } from '../i18n';

export type SkillGroup = { label: Localized; items: (Localized | string)[] };

export const skills: SkillGroup[] = [
  {
    label: { it: 'Desktop' },
    items: ['.NET', 'C#', 'WinUI', 'WinForms'],
  },
  {
    label: { it: 'Mobile e web' },
    items: ['Android', 'Kotlin', 'Java', 'React'],
  },
  {
    label: { it: 'Embedded e ricerca' },
    items: [{ it: 'Firmware in C' }, 'STM32', { it: 'Circuiti stampati' }, { it: 'Sensori indossabili' }],
  },
  {
    label: { it: 'Lingue e altro' },
    items: ['Italiano', 'English', 'Public speaking'],
  },
];
