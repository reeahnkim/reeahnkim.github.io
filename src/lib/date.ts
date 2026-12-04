const MONTHS = [
  'Jan.',
  'Feb.',
  'Mar.',
  'Apr.',
  'May',
  'Jun.',
  'Jul.',
  'Aug.',
  'Sept.',
  'Oct.',
  'Nov.',
  'Dec.',
];

/** Format a date as "Jul. 12, 2024". Dates load as UTC midnight, so read them in UTC. */
export const formatDate = (date: Date): string =>
  `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`;

/** Machine-readable date for <time datetime>. */
export const isoDate = (date: Date): string => date.toISOString().slice(0, 10);
