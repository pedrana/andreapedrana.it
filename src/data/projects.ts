import type { Localized } from '../i18n';

export type Project = {
  kind: 'project' | 'course';
  /** Proper names (product, course title) stay the same in every language. */
  title: string;
  year: Localized | string;
  /** Who it was made with or for. */
  context: Localized;
  description: Localized;
  url?: string;
  /** Shown larger, across the whole row. */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    kind: 'project',
    featured: true,
    title: 'Buoni sul Serio',
    year: { it: '2024 - oggi', en: '2024 - today' },
    context: {
      it: 'Con Freeloop · Frontend in React',
      en: 'With Freeloop · Front end in React',
    },
    description: {
      it: 'Una piattaforma digitale per incentivare il commercio locale: buoni regalo da acquistare e spendere nella rete di attività aderenti del Distretto del Commercio Alta Val Seriana. Uno strumento semplice per sostenere l’economia di prossimità e i rapporti tra cittadini e imprese.',
      en: 'A digital platform to boost local retail: gift cards to buy and spend at the network of participating businesses in the Alta Val Seriana retail district. A simple tool to support the local economy and relationships between residents and businesses.',
    },
    url: 'https://buonisulserio.it',
  },
  {
    kind: 'course',
    title: 'Hello, Python!',
    year: '2025',
    context: {
      it: 'Per Informagiovani Tutti in Pista',
      en: 'For Informagiovani Tutti in Pista',
    },
    description: {
      it: "Un corso per avvicinarsi alla programmazione in modo pratico e intuitivo. In quattro lezioni le basi di Python, dalla sintassi essenziale alla gestione dei file e all'uso dei moduli, con esercizi pratici e un progetto finale.",
      en: 'A hands-on introduction to programming. Four lessons on Python basics, from essential syntax to working with files and modules, with exercises and a final project.',
    },
  },
  {
    kind: 'course',
    title: 'No drama: la finanza personale spiegata semplice',
    year: '2026',
    context: {
      it: 'Per Informagiovani Tutti in Pista',
      en: 'For Informagiovani Tutti in Pista',
    },
    description: {
      it: 'Un corso introduttivo sui meccanismi fondamentali della gestione del denaro. In tre incontri: entrate e uscite di tutti i giorni, principi base della matematica finanziaria e una panoramica su investimenti e strumenti disponibili, con un approccio chiaro e senza tecnicismi inutili.',
      en: 'An introductory course on the fundamentals of managing money. Three sessions on everyday income and spending, basic financial maths and an overview of investments and the tools available, explained clearly and without needless jargon.',
    },
  },
];
