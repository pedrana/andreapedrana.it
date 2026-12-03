import type { Localized } from '../i18n';

export type SkillGroup = { label: Localized; items: (Localized | string)[] };

export const skills: SkillGroup[] = [
  {
    label: { it: 'Desktop', en: 'Desktop' },
    items: ['.NET', 'C#', 'WinUI', 'WinForms'],
  },
  {
    label: { it: 'Mobile e web', en: 'Mobile and web' },
    items: ['Android', 'Kotlin', 'Java', 'React'],
  },
  {
    label: { it: 'Embedded e ricerca', en: 'Embedded and research' },
    items: [
      { it: 'Firmware in C', en: 'Firmware in C' },
      'STM32',
      { it: 'Circuiti stampati', en: 'PCB design' },
      { it: 'Sensori indossabili', en: 'Wearable sensors' },
    ],
  },
  {
    label: { it: 'Lingue e altro', en: 'Languages and more' },
    items: [{ it: 'Italiano', en: 'Italian' }, 'English', 'Public speaking'],
  },
];
