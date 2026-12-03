import type { Localized } from '../i18n';

export type Publication = {
  /** Original (English) title, shown as-is in every language. */
  title: string;
  topic: Localized;
  year?: number;
  venue?: Localized | string;
  /** A thesis instead of a paper. */
  thesis?: boolean;
  /** DOI or publisher link, when available. */
  url?: string;
};

export const publications: Publication[] = [
  {
    title: 'Novel wearable sensor systems for cardiovascular monitoring',
    topic: { it: 'Monitoraggio cardiovascolare', en: 'Cardiovascular monitoring' },
    thesis: true,
    year: 2020,
    venue: { it: 'Università degli Studi di Bergamo', en: 'University of Bergamo' },
    url: 'https://aisberg.unibg.it/handle/10446/227489',
  },
  {
    title: 'Development of a Wearable In-Ear PPG System for Continuous Monitoring',
    topic: { it: 'PPG in-ear', en: 'In-ear PPG' },
    year: 2020,
    venue: 'IEEE Sensors Journal',
    url: 'https://doi.org/10.1109/JSEN.2020.3008479',
  },
  {
    title:
      'Sol-gel approach to incorporate millimeter-long carbon nanotubes into fabrics for the development of electrical-conductive textiles',
    topic: { it: 'Tessuti conduttivi', en: 'Conductive textiles' },
    year: 2020,
    venue: 'Materials Chemistry and Physics',
    url: 'https://doi.org/10.1016/j.matchemphys.2019.122218',
  },
  {
    title: 'Development of a telemedicine-oriented gait analysis system based on inertial sensors',
    topic: { it: 'Telemedicina', en: 'Telemedicine' },
    year: 2018,
    venue: 'IEEE MOCAST',
    url: 'https://doi.org/10.1109/MOCAST.2018.8376592',
  },
  {
    title: 'Development of a multi-lead ECG wearable sensor system for biomedical applications',
    topic: { it: 'ECG indossabile', en: 'Wearable ECG' },
    year: 2017,
    venue: 'IEEE IWASI',
    url: 'https://doi.org/10.1109/IWASI.2017.7974253',
  },
  {
    title: 'Wearable sensor system for multi-lead ECG measurement',
    topic: { it: 'ECG indossabile', en: 'Wearable ECG' },
    year: 2017,
    venue: 'IEEE BSN',
    url: 'https://doi.org/10.1109/BSN.2017.7936026',
  },
];
