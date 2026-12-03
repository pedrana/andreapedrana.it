import type { Localized } from '../i18n';

export type Stage = {
  km: string;
  years: string;
  label: Localized;
  title: Localized;
  detail: Localized;
  /** The stage the runner is on now ("you are here"). */
  current?: boolean;
};

export const journey: Stage[] = [
  {
    km: 'KM 0',
    years: '2011 — 2016',
    label: { it: 'Partenza' },
    title: { it: 'Laurea triennale e magistrale in Ingegneria informatica' },
    detail: { it: 'Università degli Studi di Bergamo' },
  },
  {
    km: 'KM 10',
    years: '2017 — 2020',
    label: { it: 'La salita' },
    title: { it: 'Dottorato in Ingegneria e scienze applicate' },
    detail: {
      it: 'Università degli Studi di Bergamo · Sistemi elettronici indossabili per il monitoraggio di parametri fisiologici (ECG, battito cardiaco) e piattaforme IoT. In parallelo, consulente formazione per Centrocot.',
    },
  },
  {
    km: 'KM 21',
    years: '2019 — 2021',
    label: { it: 'Metà gara' },
    title: { it: 'Firmware e R&D' },
    detail: { it: 'Sviluppatore firmware in IoTSafe, poi R&D Engineer in 221e.' },
  },
  {
    km: 'KM 30+',
    years: '2021 — oggi',
    label: { it: 'Sei qui' },
    title: { it: 'Software Engineer @ Freeloop' },
    detail: { it: 'Sviluppo di applicazioni desktop e mobile.' },
    current: true,
  },
];
