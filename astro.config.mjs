// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // A <user>.github.io site is served from the domain root, so no `base` is needed.
  site: 'https://unchartedwhispers.github.io',
  integrations: [mdx(), sitemap()],
});
