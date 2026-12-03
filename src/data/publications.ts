import type { Localized } from '../i18n';

export type Publication = {
  /** Original (English) title, shown as-is in every language. */
  title: string;
  topic: Localized;
  year?: number;
  venue?: string;
  /** DOI or publisher link, when available. */
  url?: string;
};

export const publications: Publication[] = [
  {
    title: 'Development of a multi-lead ECG wearable sensor system for biomedical applications',
    topic: { it: 'ECG indossabile' },
  },
  {
    title: 'Wearable sensor system for multi-lead ECG measurement',
    topic: { it: 'ECG indossabile' },
  },
  {
    title: 'Development of a telemedicine-oriented gait analysis system based on inertial sensors',
    topic: { it: 'Telemedicina' },
  },
  {
    title: 'Carbon nanotubes textile coating for the development of wearable sensors',
    topic: { it: 'Tessuti conduttivi' },
  },
  {
    title:
      'Sol-gel approach to incorporate millimeter-long carbon nanotubes into fabrics for the development of electrical-conductive textiles',
    topic: { it: 'Tessuti conduttivi' },
  },
];
