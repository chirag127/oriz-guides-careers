// @ts-check
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { remarkChecklist } from './src/lib/remark-checklist.ts';
import { remarkGlossary } from './src/lib/remark-glossary.ts';
import { remarkLinks } from './src/lib/remark-links.ts';
import { remarkMermaid } from './src/lib/remark-mermaid.ts';

// basePath must equal assets.base_path in wrangler.jsonc and BASE_PATH in src/lib/site.ts.
export default defineConfig({
  site: 'https://oriz.in',
  base: '/blog/careers',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [mdx(), react()],
  markdown: {
    remarkPlugins: [remarkLinks, remarkMermaid, remarkGlossary, remarkChecklist],
    shikiConfig: { theme: 'github-dark' },
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: { '~': new URL('./src', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1') },
    },
  },
});
