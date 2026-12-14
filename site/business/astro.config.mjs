// @ts-check
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { remarkGlossary } from './src/lib/glossary.ts';
import { remarkChecklist } from './src/lib/remark-checklist.ts';
import { remarkBlogLinks, remarkMermaid } from './src/lib/remark.ts';

// Served by the assets-only Worker at oriz.in/blog/business/ (see wrangler.jsonc, assets.base_path).
export default defineConfig({
  site: 'https://oriz.in',
  base: '/blog/business',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [react(), mdx(), sitemap({ filter: (page) => !page.includes('/404') })],
  markdown: {
    remarkPlugins: [remarkBlogLinks, remarkMermaid, remarkGlossary, remarkChecklist],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
