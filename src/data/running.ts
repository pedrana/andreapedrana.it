import type { Localized } from '../i18n';

export type PersonalRecord = {
  distance: Localized;
  /** Finish time as shown, e.g. "18:05" or "1:18:53". */
  time: string;
  /** Date the record was set (YYYY-MM-DD). */
  date: string;
  highlight?: boolean;
};

/** Personal records from Strava, updated by hand (phase 1). */
export const running = {
  updated: '2026-12',
  records: [
    { distance: { it: '5 km' }, time: '18:05', date: '2025-12-07' },
    { distance: { it: '10 km' }, time: '36:45', date: '2025-12-07' },
    { distance: { it: 'Mezza maratona', en: 'Half marathon' }, time: '1:18:53', date: '2026-10-11' },
    { distance: { it: 'Maratona', en: 'Marathon' }, time: '3:00:51', date: '2026-03-22', highlight: true },
  ] satisfies PersonalRecord[],
};
