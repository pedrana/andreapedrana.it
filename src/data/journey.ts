import type { Localized } from '../i18n';

export type Entry = {
  /** Role or degree. */
  title: Localized;
  org: Localized | string;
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

const unibg: Localized = { it: 'Università degli Studi di Bergamo', en: 'University of Bergamo' };

export const journey: Stage[] = [
  {
    km: 'KM 0',
    years: '2011 - 2016',
    label: { it: 'Partenza', en: 'Start' },
    entries: [
      {
        title: { it: 'Laurea magistrale in Ingegneria informatica', en: 'MSc in Computer Engineering' },
        org: unibg,
        period: '2014 - 2016',
        description: {
          it: '110/110 con lode. Tesi: “Caratterizzazione e sviluppo di elettronica indossabile per la misura di biopotenziali”.',
          en: '110/110 cum laude. Thesis: “Characterisation and development of wearable electronics for biopotential measurement”.',
        },
      },
      {
        title: { it: 'Laurea triennale in Ingegneria informatica', en: 'BSc in Computer Engineering' },
        org: unibg,
        period: '2011 - 2015',
        description: {
          it: "Tesi: “Sviluppo di un'applicazione Android per il monitoraggio della camminata mediante l'impiego di sensori inerziali”.",
          en: 'Thesis: “Development of an Android application for gait monitoring using inertial sensors”.',
        },
      },
    ],
  },
  {
    km: 'KM 10',
    years: '2017 - 2020',
    label: { it: 'La salita', en: 'The climb' },
    entries: [
      {
        title: { it: 'Dottorato in Ingegneria e Scienze applicate', en: 'PhD in Engineering and Applied Sciences' },
        org: unibg,
        period: '2017 - 2020',
        description: {
          it: 'Tesi: “Novel wearable sensor systems for cardiovascular monitoring”. Dispositivi elettronici indossabili e miniaturizzati per il monitoraggio di parametri fisiologici (ECG, battito cardiaco) e piattaforme IoT.',
          en: 'Thesis: “Novel wearable sensor systems for cardiovascular monitoring”. Miniaturised wearable electronics for monitoring physiological parameters (ECG, heart rate) and IoT platforms.',
        },
      },
      {
        title: { it: 'Ricerca e didattica', en: 'Research and teaching' },
        org: unibg,
        period: '2017 - 2020',
        description: {
          it: 'Collaboratore e poi assegnista di ricerca nel 2017: caratterizzazione elettrica di tessuti al grafene, body sensor network e algoritmi di motion capture per un base layer indossabile. Dal 2017 al 2020 tutor ed esercitatore per i corsi di sensori, progettazione dei sistemi elettronici, elettronica e misure industriali, biomedical sensors e smart sensor systems.',
          en: 'Research assistant, then research fellow in 2017: electrical characterisation of graphene textiles, body sensor networks and motion capture algorithms for a wearable base layer. From 2017 to 2020, teaching assistant for courses on sensors, electronic system design, electronics and industrial measurements, biomedical sensors and smart sensor systems.',
        },
      },
      {
        title: { it: 'Consulente formazione', en: 'Training consultant' },
        org: 'Centrocot',
        period: '2018 - 2020',
        description: {
          it: 'Lezioni e dimostrazioni di laboratorio sullo sviluppo di sistemi elettronici indossabili.',
          en: 'Lectures and lab demonstrations on building wearable electronic systems.',
        },
      },
    ],
  },
  {
    km: 'KM 21',
    years: '2019 - 2021',
    label: { it: 'Metà gara', en: 'Halfway' },
    entries: [
      {
        title: { it: 'R&D Engineer', en: 'R&D Engineer' },
        org: '221e',
        period: '2020 - 2021',
        description: {
          it: 'Ricerca e sviluppo di firmware per microcontrollori ST su sistemi indossabili e di monitoraggio industriale. Progettazione di circuiti stampati, analisi dei dati e algoritmi per sensori inerziali e parametri fisiologici.',
          en: 'Firmware research and development for ST microcontrollers in wearable and industrial monitoring systems. PCB design, data analysis and algorithms for inertial sensors and physiological parameters.',
        },
      },
      {
        title: { it: 'Sviluppatore firmware', en: 'Firmware developer' },
        org: 'IoTSafe',
        period: '2019 - 2020',
        description: {
          it: 'Firmware per una rete di sensori dedicata alla manutenzione predittiva di impianti.',
          en: 'Firmware for a sensor network used for predictive maintenance of industrial plants.',
        },
      },
    ],
  },
  {
    km: 'KM 30+',
    years: { it: '2021 - oggi', en: '2021 - today' },
    label: { it: 'Sei qui', en: 'You are here' },
    entries: [
      {
        title: { it: 'Software Engineer', en: 'Software Engineer' },
        org: 'Freeloop',
        orgUrl: 'https://www.freeloop.it',
        period: { it: '2021 - oggi', en: '2021 - today' },
        description: {
          it: 'Applicazioni desktop in .NET e C# con WinUI e WinForms, app Android native in Kotlin e Java, frontend in React.',
          en: 'Desktop applications in .NET and C# with WinUI and WinForms, native Android apps in Kotlin and Java, React front ends.',
        },
      },
    ],
    current: true,
  },
];
