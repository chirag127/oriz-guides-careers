// Astro renders each post's MDX. src/lib/posts.ts validates the frontmatter (the unit tests cover it), so the
// collection schema only needs the slug, which is also the entry id.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({
    pattern: '**/*.mdx',
    base: './content',
    generateId: ({ data }) => String(data.slug),
  }),
  schema: z.object({ slug: z.string() }),
});

export const collections = { posts };
