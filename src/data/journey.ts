import type { Localized } from '../i18n';

export type Entry = {
  /** Role or degree. */
  title: Localized;
  org: string;
  /** Organization website, when worth linking. */
  orgUrl?: string;
  period: Localized | string;
  description?: Localized;
};

export type Stage = {
  km: string;
  years: Localized | string;
  label: Localized;
  entries: Entry[];
  /** The stage the runner is on now ("you are here"). */
  current?: boolean;
};

const unibg = 'Università degli Studi di Bergamo';

export const journey: Stage[] = [
  {
    km: 'KM 0',
    years: '2011 — 2016',
    label: { it: 'Partenza' },
    entries: [
      {
        title: { it: 'Laurea magistrale in Ingegneria informatica' },
        org: unibg,
        period: '2014 — 2016',
        description: {
          it: '110/110 con lode. Tesi: caratterizzazione e sviluppo di elettronica indossabile per la misura di biopotenziali.',
        },
      },
      {
        title: { it: 'Laurea triennale in Ingegneria informatica' },
        org: unibg,
        period: '2011 — 2015',
        description: {
          it: "Tesi: un'applicazione Android per il monitoraggio della camminata con sensori inerziali.",
        },
      },
    ],
  },
  {
    km: 'KM 10',
    years: '2017 — 2020',
    label: { it: 'La salita' },
    entries: [
      {
        title: { it: 'Dottorato in Ingegneria e Scienze applicate' },
        org: unibg,
        period: '2017 — 2020',
        description: {
          it: 'Tesi: “Novel wearable sensor systems for cardiovascular monitoring”. Dispositivi elettronici indossabili e miniaturizzati per il monitoraggio di parametri fisiologici (ECG, battito cardiaco) e piattaforme IoT.',
        },
      },
      {
        title: { it: 'Tutor ed esercitatore' },
        org: unibg,
        period: '2017 — 2020',
        description: {
          it: 'Esercitazioni e tutorato per i corsi di sensori, progettazione dei sistemi elettronici, elettronica e misure industriali, biomedical sensors, smart sensor systems e laboratorio di elettronica.',
        },
      },
      {
        title: { it: 'Consulente formazione' },
        org: 'Centrocot',
        period: '2018 — 2020',
        description: {
          it: 'Lezioni e dimostrazioni di laboratorio sullo sviluppo di sistemi elettronici indossabili.',
        },
      },
      {
        title: { it: 'Assegnista di ricerca' },
        org: unibg,
        period: '2017',
        description: {
          it: 'Body sensor network, circuiti flessibili e algoritmi di motion capture per un base layer indossabile altamente automatizzato.',
        },
      },
      {
        title: { it: 'Collaboratore di ricerca' },
        org: unibg,
        period: '2017',
        description: { it: 'Caratterizzazione elettrica di tessuti al grafene e dei relativi prototipi.' },
      },
    ],
  },
  {
    km: 'KM 21',
    years: '2019 — 2021',
    label: { it: 'Metà gara' },
    entries: [
      {
        title: { it: 'R&D Engineer' },
        org: '221e',
        period: '2020 — 2021',
        description: {
          it: 'Ricerca e sviluppo di firmware per microcontrollori ST su sistemi indossabili e di monitoraggio industriale. Progettazione di circuiti stampati, analisi dei dati e algoritmi per sensori inerziali e parametri fisiologici.',
        },
      },
      {
        title: { it: 'Sviluppatore firmware' },
        org: 'IoTSafe',
        period: '2019 — 2020',
        description: {
          it: 'Firmware per una rete di sensori dedicata alla manutenzione predittiva di impianti.',
        },
      },
    ],
  },
  {
    km: 'KM 30+',
    years: { it: '2021 — oggi', en: '2021 — today' },
    label: { it: 'Sei qui' },
    entries: [
      {
        title: { it: 'Software Engineer' },
        org: 'Freeloop',
        orgUrl: 'https://www.freeloop.it',
        period: { it: '2021 — oggi', en: '2021 — today' },
        description: {
          it: 'Applicazioni desktop in .NET e C# con WinUI (WinForms per i progetti più datati), app Android native in Kotlin e Java, frontend in React.',
        },
      },
    ],
    current: true,
  },
];
