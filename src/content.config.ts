import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Project case studies. Each file in src/content/projects becomes /projects/<file name>/.
const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    /** One-line description, shown on the home page and the project index. */
    description: z.string(),
    /** The question each detail page opens with. */
    question: z.string(),
    /** A bare year in YAML parses as a number, so coerce it back to text. */
    period: z.coerce.string(),
    role: z.string(),
    /** Position on the project index, lowest first. */
    order: z.number(),
    links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
  }),
});

// Externally published articles, kept in one list with a title, date and URL each.
const writing = defineCollection({
  loader: file('./src/content/writing.json'),
  schema: z.object({
    title: z.string(),
    publishDate: z.coerce.date(),
    url: z.url(),
    outlet: z.string(),
    /** Featured entries appear on the home page. */
    featured: z.boolean().default(false),
  }),
});

export const collections = { projects, writing };
