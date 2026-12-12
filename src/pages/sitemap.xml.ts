import { getPosts } from '~/lib/content';
import { staticPaths } from '~/lib/routes';
import { SITE_URL } from '~/lib/site';

export function GET() {
  const updated = new Map(getPosts().map((p) => [p.slug, p.updated]));
  const urls = [
    { loc: SITE_URL, lastmod: undefined as string | undefined },
    ...staticPaths()
      .filter((p) => !p.includes('page'))
      .map((p) => ({ loc: `${SITE_URL}${p.join('/')}/`, lastmod: updated.get(p[0] ?? '') })),
  ];
  const body = urls
    .map((u) => `<url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
