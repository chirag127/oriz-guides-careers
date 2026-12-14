import { HUB } from './taxonomy.ts';

/** Astro `base` and Workers assets.base_path. Keep in sync with astro.config.mjs and wrangler.jsonc. */
export const BASE_PATH = '/blog/careers';
export const SITE_URL = 'https://oriz.in/blog/careers/';
export const BLOG_URL = 'https://oriz.in/blog/';
export const REPO_URL = 'https://github.com/chirag127/oriz-blog-careers';

export const SITE = {
  name: HUB.name,
  url: SITE_URL,
  tagline: 'Indian salaries, offers and workplace rights, explained with sources',
  description: HUB.description,
  locale: 'en_IN',
  defaultOgImage: 'https://oriz.in/og-default.png',
} as const;

/** Site-relative path (starting with /) to a URL under the base path. Absolute URLs pass through. */
export function href(path: string): string {
  return /^https?:/i.test(path) ? path : `${BASE_PATH}${path}`;
}

export function postUrl(slug: string): string {
  return `${SITE_URL}${slug}/`;
}

/** Oriz tool links used by <ToolLink app tool>. Unknown tools fall back to the app root. */
const TOOL_PATHS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  money: {},
  documents: { 'pdf-text': '/tools/files/pdf-to-text/', resume: '/resume/', invoice: '/invoice/' },
};

export function toolHref(app: string, tool: string): string {
  const mapped = TOOL_PATHS[app]?.[tool];
  if (mapped) return `https://oriz.in${mapped}`;
  if (app === 'documents') return 'https://oriz.in/tools/files/';
  return `https://oriz.in/${app}/${tool}/`;
}
