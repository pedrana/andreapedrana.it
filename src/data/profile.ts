import type { Localized } from '../i18n';

export const profile = {
  name: 'Andrea Pedrana',
  firstName: 'Andrea',
  role: 'Software Engineer',
  tagline: {
    it: 'Software engineer in Freeloop. Dai sensori indossabili del dottorato alle app desktop e mobile di oggi. Nel tempo libero macino chilometri.',
    en: 'Software engineer at Freeloop. From wearable sensors during my PhD to the desktop and mobile apps of today. In my spare time, I rack up the kilometres.',
  } satisfies Localized,
  bibNumber: '42',
  /** Public contact address. Left empty until the address on andreapedrana.it is decided. */
  email: undefined as string | undefined,
  /** Path of the downloadable CV in /public. Left empty until the PDF is ready. */
  cvUrl: undefined as string | undefined,
  links: {
    linkedin: 'https://www.linkedin.com/in/andrea-pedrana/',
    github: 'https://github.com/pedrana',
    strava: 'https://www.strava.com/athletes/103497980',
  },
};
