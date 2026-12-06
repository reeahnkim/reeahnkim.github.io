// Site-wide settings. Pages, the footer and the share images read from here.

export const SITE = {
  /** Site name, used in <title> and og:site_name. */
  title: 'Reeahn Kim',
  /** Default meta description for pages that don't set their own. */
  description: 'Reeahn Kim studies how vision models work with cameras.',
  /** Default share image, generated at build time by src/pages/og/[slug].png.ts. */
  ogImage: '/og/site.png',
} as const;

export const CONTACT = {
  email: 'rakim21@snu.ac.kr',
  scholar: 'https://scholar.google.com/citations?user=QRFthQfgtwcC',
  github: 'https://github.com/reeahnkim',
} as const;

/** The CV as a PDF in public/, relative to the site root. */
export const CV_URL = '/Reeahn_Kim_CV.pdf';
