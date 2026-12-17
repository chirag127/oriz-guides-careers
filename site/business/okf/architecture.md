---
type: Reference
description: How the business blog site is built, served and deployed (Astro 7 static site, oriz-shell and oriz-design from oriz-kit, Worker).
tags: [architecture, astro, cloudflare, oriz-kit]
generated:
  by: claude
  at: 2026-12-12
---

# Site architecture

## Build

- Astro 7, `output: 'static'`, `base: '/blog/business'`, `trailingSlash: 'always'`, `build.format: 'directory'`. Output goes to `dist/`.
- Ported from Next.js 16 on 2026-12-12. All posts and URLs are unchanged.
- Posts are read from `content/**/*.mdx` at build time by `src/lib/posts.ts` (frontmatter checked with zod; unknown category or subcategory fails the build). `src/content.config.ts` registers the same files as an Astro collection with the frontmatter slug as the entry id, so Astro renders the MDX.
- Remark plugins (in `astro.config.mjs`): `remarkBlogLinks` maps `/blog/<slug>/` links, `remarkMermaid` turns mermaid fences into `<Mermaid>`, `remarkGlossary` wraps the first use of each term in `<GlossaryTerm>`.
- One catch-all route `src/pages/[...path].astro` serves flat post URLs `/blog/business/<slug>/`, category listings `/<category>/`, subcategory listings `/<category>/<sub>/`, and pages `/page/<n>/` (12 posts per page). Empty subcategories get no page.
- `scripts/check-files.ts` fails above 19,000 files in `dist/`.
- Links written as `/blog/<slug>/` are mapped at build time: local slugs to this hub, known slugs of other hubs (`src/lib/links.ts`) to `/blog/<hub>/<slug>/`. A unit test fails on any unknown link.

## Page parts

- Look copied from oriz-finance: full width, left sidebar of categories, rounded auto-fit card grid, 18px reading text, shared header with the round O mark and "Oriz Business", header not sticky on desktop.
- Shell from `@chirag127/oriz-shell` (BaseLayout, Header, Footer) and tokens from `@chirag127/oriz-design`, both linked with `file:../../../../../../../oriz-misc/subs/oriz-kit/packages/...`.
- Post page: breadcrumbs, TL;DR from frontmatter, in-content TOC (below 1280px), right "On this page" TOC with scroll highlight (from 1280px), MDX body, sources, related posts (tag and taxonomy score, no AI).
- JSON-LD built in `src/lib/jsonld.ts`: WebSite, Article, BreadcrumbList (from the shell) and FAQPage (only from the visible FAQ section).
- Charts are server-rendered HTML bars (no chart JS). Mermaid loads lazily near the viewport.
- Removed in the port: Pagefind search, ads and consent banner (they came from the old Next.js kit packages). Re-add through oriz-shell when it offers them.

## Hosting

- `wrangler.jsonc`: assets-only Worker `oriz-blog-business`, directory `./dist`, `assets.base_path` `/blog/business`, `not_found_handling` `404-page`, no `main`, `workers_dev` on. oriz.in routes are added by the Finalize stage.
- `.github/workflows/ci.yml` runs typecheck, lint, test, build with npm (`legacy-peer-deps`). `deploy.yml` deploys on main with repo secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. The `file:` links need the oriz-kit checkout beside this repo, so CI must check out oriz-kit too before it can pass [LIKELY].
