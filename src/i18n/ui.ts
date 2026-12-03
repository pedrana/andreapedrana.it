import type { Localized } from './index';

/** Interface texts (labels, headings, buttons). English to be completed in phase 2. */
export const ui = {
  metaTitle: { it: 'Andrea Pedrana — Software Engineer' },
  metaDescription: {
    it: 'Andrea Pedrana, software engineer in Freeloop con un dottorato in sensori indossabili. Percorso, competenze, ricerca e corsa.',
  },
  skipLink: { it: 'Vai al contenuto' },
  navLabel: { it: 'Principale' },
  langLabel: { it: 'Lingua' },
  socialLabel: { it: 'Social' },

  nav: {
    journey: { it: 'Percorso' },
    skills: { it: 'Competenze' },
    research: { it: 'Ricerca' },
    running: { it: 'Corsa' },
    contact: { it: 'Contatti' },
  },

  hero: {
    kicker: { it: '// SOFTWARE ENGINEER · PHD' },
    journeyCta: { it: 'Il mio percorso' },
    cvCta: { it: 'Scarica il CV' },
  },

  journey: {
    title: { it: 'Il percorso' },
    intro: { it: 'Una carriera a tappe, come una gara lunga.' },
  },

  skills: {
    title: { it: 'Attrezzatura' },
    intro: { it: 'Quello che porto in gara ogni giorno.' },
  },

  running: {
    kicker: { it: "// FUORI DALL'UFFICIO" },
    title: { it: 'Si corre.' },
    intro: { it: 'La corsa è il mio modo di staccare. Qui sotto i record personali, presi da Strava.' },
    updated: { it: 'Aggiornato a' },
    stravaCta: { it: 'Seguimi su Strava' },
    tableCaption: { it: 'Classifica personale' },
    colDistance: { it: 'Distanza' },
    colTime: { it: 'Tempo' },
    colDate: { it: 'Data' },
  },

  research: {
    title: { it: 'Ricerca' },
    intro: { it: 'Dagli anni del dottorato: sensori indossabili, tessuti conduttivi, telemedicina.' },
    publication: { it: 'Pubblicazione' },
  },

  finish: {
    kicker: { it: '// TRAGUARDO' },
    title: { it: 'Scrivimi.' },
    linkedinCta: { it: 'Scrivimi su LinkedIn' },
    cvCta: { it: 'CV (PDF)' },
  },
} satisfies Record<string, Localized | Record<string, Localized>>;
