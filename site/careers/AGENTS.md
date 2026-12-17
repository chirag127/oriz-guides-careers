# Oriz careers blog: agent instructions

The careers hub at `oriz.in/blog/careers/`: Indian salaries, offers, workplace rights, job search and tech
careers. No job listings. Read `okf/index.md` first.

## Where this repo lives

- Repo `chirag127/oriz-blog-careers`, a submodule at `hubs/oriz-blog-careers/` in the blog umbrella
  `chirag127/oriz-guides`. In the `C:/ws` workspace: `repos/own/public/oriz-in/guides/hubs/oriz-blog-careers/`.
- `oriz-guides` is the `guides/` submodule of the top umbrella `chirag127/oriz-root` (the home site, with `apps/`
  = oriz-apps and `kit/` = oriz-kit).
- Shared blog assets (the `/blog/` index, RSS, redirects, cross-hub checks, taxonomy and blog rules) live in
  `oriz-guides`, not here. Commit and push here first, then bump the pointer in `oriz-guides`.
- The build reads nothing outside this folder. Kit packages come from `vendor/*.tgz`.

## Stack

- Astro 7 static site, `base: '/blog/careers'`. Shared shell and tokens from `@chirag127/oriz-shell` and `oriz-design` (`file:../../../../../../../oriz-misc/subs/oriz-kit/packages/*`). Posts are MDX in a content collection (`src/content.config.ts`); frontmatter is validated in `src/lib/content.ts`.
- Look copies oriz-finance: full width, left sidebar, rounded card grid, 18px reading text. Install with `npm install --legacy-peer-deps`.
- Hosted as an assets-only Cloudflare Worker (`wrangler.jsonc`, `dist/`). Deploy to workers.dev only.

## Commands

| Job | Command |
| --- | --- |
| Type-check | `npm run typecheck` |
| Lint | `npm run lint` |
| Unit tests | `npm test` |
| Build | `npm run build` |
| Preview | `npm run preview` |

## Rules

- New posts go in `content/<category>/<subcategory>/<slug>.mdx` with the frontmatter in `okf/decisions.md`.
  The file name must equal `slug`. Categories and subcategories come from `src/lib/taxonomy.ts`.
- MDX components: `<Callout type title>`, `<ToolLink app tool label>`, `<Chart type title data x y>`, mermaid
  code blocks. Glossary terms in `src/lib/glossary.ts` get popovers automatically.
- `sensitive: true` turns ads off on that post. No runtime AI calls on any page.
- Never create `log.md`; update okf notes in place.
