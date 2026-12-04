// Site-wide settings. Pages, the footer and the share images read from here.

export const SITE = {
  /** Site name, used in the header, <title> and og:site_name. */
  title: 'Reeahn Kim',
  /** Default meta description for pages that don't set their own. */
  description:
    'Reeahn Kim studies how vision models work with cameras, as a graduate researcher at Seoul National University.',
  /** Default share image, generated at build time by src/pages/og/[slug].png.ts. */
  ogImage: '/og/site.png',
} as const;

export const CONTACT = {
  email: 'rakim21@snu.ac.kr',
  scholar: 'https://scholar.google.com/citations?user=QRFthQfgtwcC',
  github: 'https://github.com/UnchartedWhispers',
} as const;

/** Header navigation. `href` is relative to the site root. */
export const NAV_ITEMS = [
  { href: '/projects/', label: 'Projects' },
  { href: '/writing/', label: 'Writing' },
  { href: '/about/', label: 'About' },
  { href: '/cv/', label: 'CV' },
] as const;

export const NUNCHI_SWEEP_URL = 'https://unchartedwhispers.github.io/nunchi/metering-sweep.html';
