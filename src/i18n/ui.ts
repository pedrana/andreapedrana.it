import type { Localized } from './index';

/** Interface texts (labels, headings, buttons). */
export const ui = {
  metaTitle: { it: 'Andrea Pedrana | Software Engineer', en: 'Andrea Pedrana | Software Engineer' },
  metaDescription: {
    it: 'Andrea Pedrana, software engineer in Freeloop con un dottorato in sensori indossabili. Percorso, competenze, ricerca e corsa.',
    en: 'Andrea Pedrana, software engineer at Freeloop with a PhD in wearable sensors. Career, skills, research and running.',
  },
  skipLink: { it: 'Vai al contenuto', en: 'Skip to content' },
  navLabel: { it: 'Principale', en: 'Main' },
  langLabel: { it: 'Lingua', en: 'Language' },
  menu: { it: 'Menu', en: 'Menu' },
  socialLabel: { it: 'Social', en: 'Social' },

  nav: {
    about: { it: 'Chi sono', en: 'About' },
    journey: { it: 'Percorso', en: 'Journey' },
    skills: { it: 'Competenze', en: 'Skills' },
    running: { it: 'Corsa', en: 'Running' },
    projects: { it: 'Progetti', en: 'Projects' },
    research: { it: 'Ricerca', en: 'Research' },
    contact: { it: 'Contatti', en: 'Contact' },
  },

  hero: {
    kicker: { it: '// SOFTWARE ENGINEER · PHD', en: '// SOFTWARE ENGINEER · PHD' },
    journeyCta: { it: 'Il mio percorso', en: 'My journey' },
    cvCta: { it: 'Scarica il CV', en: 'Download my CV' },
  },

  about: {
    kicker: { it: '// RISCALDAMENTO', en: '// WARM-UP' },
    title: { it: 'Chi sono', en: 'About me' },
  },

  journey: {
    title: { it: 'Il percorso', en: 'The journey' },
    intro: { it: 'Una carriera a tappe, come una gara lunga.', en: 'A career in stages, like a long race.' },
  },

  skills: {
    title: { it: 'Attrezzatura', en: 'Gear' },
    intro: { it: 'Quello che porto in gara ogni giorno.', en: 'What I take to the start line every day.' },
  },

  running: {
    kicker: { it: "// FUORI DALL'UFFICIO", en: '// AWAY FROM THE DESK' },
    title: { it: 'Si corre.', en: "Let's run." },
    intro: {
      it: "La corsa è il mio modo di staccare. I record personali sono tempi ufficiali di gara, i numeri dell'anno arrivano da Strava.",
      en: "Running is how I switch off. My personal bests are official race times, this year's numbers come from Strava.",
    },
    ytdCaption: { it: 'Su Strava nel', en: 'On Strava in' },
    ytdKm: { it: 'Chilometri', en: 'Kilometres' },
    ytdRuns: { it: 'Corse', en: 'Runs' },
    updated: { it: 'Aggiornato a', en: 'Updated' },
    stravaCta: { it: 'Seguimi su Strava', en: 'Follow me on Strava' },
    tableCaption: { it: 'Record personali', en: 'Personal bests' },
    colDistance: { it: 'Distanza', en: 'Distance' },
    colTime: { it: 'Tempo', en: 'Time' },
    colDate: { it: 'Data', en: 'Date' },
  },

  projects: {
    title: { it: 'Progetti', en: 'Projects' },
    intro: {
      it: 'Il lavoro più recente, tra sviluppo e divulgazione.',
      en: 'Recent work, from building software to teaching it.',
    },
    project: { it: 'Progetto', en: 'Project' },
    course: { it: 'Corso', en: 'Course' },
  },

  research: {
    title: { it: 'Ricerca', en: 'Research' },
    intro: {
      it: 'Una selezione dagli anni del dottorato: sensori indossabili, tessuti conduttivi, telemedicina.',
      en: 'A selection from my PhD years: wearable sensors, conductive textiles, telemedicine.',
    },
    publication: { it: 'Pubblicazione', en: 'Paper' },
    thesis: { it: 'Tesi di dottorato', en: 'PhD thesis' },
  },

  finish: {
    kicker: { it: '// TRAGUARDO', en: '// FINISH LINE' },
    title: { it: 'Scrivimi.', en: 'Get in touch.' },
    linkedinCta: { it: 'Scrivimi su LinkedIn', en: 'Message me on LinkedIn' },
    cvCta: { it: 'CV (PDF)', en: 'CV (PDF)' },
  },
} satisfies Record<string, Localized | Record<string, Localized>>;
