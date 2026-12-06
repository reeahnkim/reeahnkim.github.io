import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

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

export const collections = { writing };
