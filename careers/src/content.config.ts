import { defineCollection } from 'astro:content';
import { basename } from 'node:path';
import { glob } from 'astro/loaders';

// Frontmatter is validated at build time by src/lib/content.ts; the collection only renders the bodies.
const posts = defineCollection({
  loader: glob({
    pattern: '**/*.mdx',
    base: './content',
    generateId: ({ entry }) => basename(entry, '.mdx'),
  }),
});

export const collections = { posts };
