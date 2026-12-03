import type { Localized } from '../i18n';

export type PersonalRecord = {
  distance: Localized;
  /** Finish time as shown, e.g. "36:59" or "1:19:03". */
  time: string;
  /** Date the record was set (YYYY-MM or YYYY-MM-DD). */
  date: string;
  highlight?: boolean;
};

/** Personal records: official race times, updated by hand. */
export const running = {
  updated: '2026-12',
  records: [
    { distance: { it: '10 km' }, time: '36:59', date: '2025-12-07' },
    { distance: { it: 'Mezza maratona', en: 'Half marathon' }, time: '1:19:03', date: '2026-11' },
    { distance: { it: 'Maratona', en: 'Marathon' }, time: '3:03:10', date: '2026-03-22', highlight: true },
  ] satisfies PersonalRecord[],
};
