// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { existsSync } from 'node:fs';

// /cv opens the PDF once Reeahn_Kim_CV.pdf is in public/. Until then it goes to the home page.
const hasCv = existsSync(new URL('./public/Reeahn_Kim_CV.pdf', import.meta.url));

// https://astro.build/config
export default defineConfig({
  // A <user>.github.io site is served from the domain root, so no `base` is needed.
  site: 'https://reeahnkim.github.io',
  // The site is one page now. Old addresses forward to the matching section.
  redirects: {
    '/about': '/#about',
    '/projects': '/#projects',
    '/projects/nunchi': '/nunchi/',
    '/projects/ati': '/#demos',
    '/writing': '/#writing',
    '/cv': hasCv ? '/Reeahn_Kim_CV.pdf' : '/',
  },
  integrations: [mdx(), sitemap()],
});
