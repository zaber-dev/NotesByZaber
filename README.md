# Zaber's Note

> Things I've learned, built, broken, questioned, and figured out.

**[notes.zaber.dev](https://notes.zaber.dev)**

An open-source, enterprise-grade static blog engine built with [Astro](https://astro.build).
Write articles as plain Markdown files, organize them into categories with
folders, and publish to GitHub Pages on your own subdomain — no CMS, no
database, no server.

<p align="center">
  <img src=".github/assets/screenshot-light.png" alt="Zaber's Note homepage, light mode" width="49%" />
  <img src=".github/assets/screenshot-dark.png" alt="Zaber's Note homepage, dark mode" width="49%" />
</p>

## Features

- **Markdown-first authoring** — every note is one `.md` file with typed
  frontmatter. No admin panel, no database; git _is_ the CMS.
- **Folders as shelves** — a note's location on disk _is_ its shelf
  (category). Nested folders become nested shelves automatically, with a
  `/shelves` index page for browsing them.
- **Threads** — group multi-part notes with a `series` field and get
  automatic ordering, a threads index, and prev/next navigation.
- **A `/now` page** — a short, dated statement of what's currently going
  on, in the spirit of [nownownow.com](https://nownownow.com/about) — not
  something most blog templates ship with.
- **Full SEO stack** — canonical URLs, Open Graph & Twitter Card metadata,
  `BlogPosting`/`BreadcrumbList`/`Person`/`WebSite` JSON-LD, sitemap, RSS
  feed, and per-note SEO overrides.
- **Built for speed** — Astro ships zero client-side JavaScript by default;
  fonts are self-hosted variable fonts; images are optimized at build time.
  Nothing renders on a server at request time.
- **Reading time, tags, timeline** — reading time is computed from word
  count, tags get their own index pages, and `/timeline` renders a
  chronological life-and-work timeline from a single data file.
- **Related notes & sharing** — each note surfaces a "Keep reading" row
  ranked by shared tags/category, plus share links (X, LinkedIn, Reddit,
  copy link) and a [Free Comments](https://freecomments.io) thread.
- **Light & dark mode** — a flicker-free theme toggle with a single warm
  accent color, tuned separately for both themes.
- **Content lives in its own branch** — notes publish from the `content`
  branch (just `.md`/`.json`, no engine code) and auto-trigger a full
  static rebuild + deploy, so writing never touches build tooling.
- **Bold, confident typography** — a heavy grotesque display face for
  headings, pill badges instead of mono labels, and a real reading column —
  not the default "blog theme" look.
- **Beautiful code blocks** — syntax highlighting via [Expressive Code](https://expressive-code.com/),
  themed to match the site.

## Tech stack

[Astro](https://astro.build) · [Tailwind CSS v4](https://tailwindcss.com) ·
TypeScript · [Expressive Code](https://expressive-code.com) · self-hosted
[Fontsource](https://fontsource.org) variable fonts · GitHub Actions ·
GitHub Pages

## Quick start

```bash
git clone https://github.com/zaber-dev/NotesByZaber.git
cd NotesByZaber
npm install
npm run sync:content   # pulls articles from the `content` branch — see below
npm run dev
```

The site runs at `http://localhost:4321`.

| Command                | Purpose                                                                                      |
| ---------------------- | -------------------------------------------------------------------------------------------- |
| `npm run dev`          | Local dev server with hot reload (drafts visible)                                            |
| `npm run build`        | Type-check and build the production site to `dist/`                                          |
| `npm run preview`      | Preview the production build locally                                                         |
| `npm run check`        | Run `astro check` (types + diagnostics)                                                      |
| `npm run format`       | Format the codebase with Prettier                                                            |
| `npm run generate:og`  | Regenerate the default social share image                                                    |
| `npm run sync:content` | Pull `src/content/{articles,timeline,site.json,now.json,about.md}` from the `content` branch |

## Two branches: engine and content

This repo deliberately splits in two:

- **`main`** — the Astro engine: components, layouts, styles, config. No
  article text or personal data lives here (`src/content/articles`,
  `src/content/timeline`, `src/content/site.json`, `src/content/now.json`,
  and `src/content/about.md` are gitignored on this branch, aside from an
  empty `.gitkeep` for the two directories).
- **`content`** — an orphan branch containing _only_ `articles/`,
  `timeline/timeline.json`, `site.json` (site title/tagline/description,
  author info, Google Analytics ID, Free Comments site key), `now.json`
  (the `/now` page), and `about.md` (the `/about` page body). No engine
  code, nothing to build.

Publishing is just committing a `.md` file to the `content` branch —
pushing it asks [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml)
on `main` to run (see [Deploying to your own domain](#deploying-to-your-own-domain)
for why `content` can't just run it directly). That workflow checks out
`main`, runs `npm run sync:content` to pull the latest content branch into
`src/content/`, statically builds the whole site, and deploys it. Pushing
to `main` does the same, directly. Either way, the live site is a fully
pre-rendered static build — this is _not_ a client-side fetch of raw
Markdown at page-load, which would break the SEO and zero-JS performance
this template is built around. The trade-off is a short, fully automatic
CI delay (well under a minute) between pushing an article and seeing it
live, instead of no delay at all.

For local writing, `npm run sync:content` (see table above) pulls the
`content` branch's articles, timeline, site identity, `/now` page, and
`/about` body into your working tree — it's gitignored on `main`, so
nothing you sync gets accidentally committed to the engine branch.

## Writing an article

Article files belong on the `content` branch, structured exactly like
`src/content/articles/` below (that branch's root _is_ the content root —
no `src/content/` prefix there). The folder path becomes the shelf
(category), and shows up automatically on the `/shelves` index:

```
src/content/articles/
├── engineering/
│   ├── why-i-stopped-writing-clever-code.md      -> /notes/engineering/why-i-stopped-writing-clever-code
│   └── databases/
│       └── indexing-101.md                       -> shelf "engineering/databases"
├── career/
│   └── what-nobody-tells-you-about-freelancing.md
└── life/
    └── on-questioning-your-own-defaults.md
```

Every article needs frontmatter matching the schema in
[`src/content.config.ts`](./src/content.config.ts):

```md
---
title: "Your Title Here"
description: "One or two sentences. Also used as the SEO/OG description."
date: 2026-01-14
updated: 2026-01-20 # optional — shown as "Updated" if present
tags: ["engineering", "craft"]
draft: false # true hides it outside `npm run dev`
featured: false # true surfaces it in the homepage hero slot
series: # optional — omit entirely for standalone articles
  name: "Building a Distributed Cache"
  part: 1
cover: "./cover.jpg" # optional — relative to this file
coverAlt: "Description of the cover image"
seo: # optional — overrides for search/social only
  title: "Custom <title> if different from the article title"
  description: "Custom meta description"
  noIndex: false
---

Your article body, in Markdown, starts here.
```

- **Shelf** comes entirely from the folder — there's no `category` field
  to keep in sync, and it appears on `/shelves` automatically.
- **Tags** get automatic index pages at `/tags/<tag>`.
- **Threads** (multi-part notes) are automatically ordered by `part` and
  linked with prev/next navigation; the thread itself gets an index at
  `/threads/<slug>`.
- **Reading time** is computed automatically from the article body — nothing
  to fill in.
- Cover images go through Astro's built-in image optimization
  (`astro:assets`), so use a relative path and a reasonably sized source
  file.

### The life & work timeline

`/timeline` is generated from `timeline/timeline.json` on the `content`
branch (synced to `src/content/timeline/timeline.json` locally) — a flat
array of dated entries (`work`, `education`, `project`, `writing`, or
`milestone`). Edit that file directly; it's intentionally not Markdown
because these are one-line milestones, not articles.

## Deploying to your own domain

This repo deploys itself via [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml)
on every push to `main`, using GitHub's native Pages Actions (no `gh-pages`
branch, no third-party action). A push to `content` doesn't deploy
directly — GitHub Pages' deploy environment only allows deployments
triggered from `main`, so `content` carries its own tiny workflow (also at
`.github/workflows/deploy.yml`, but not identical — see the comments in
both files) that just asks `main`'s workflow to run via `workflow_dispatch`.
Either way, pushing to either branch ends in a build that always runs
against `main`'s code with whatever is currently on `content` synced in.

To use this template for your own subdomain:

1. **Update engine config** — edit `src/consts.ts` (canonical URL, nav
   links, license attribution credit).
2. **Set your domain** — update `site` in `astro.config.mjs` and the
   contents of `public/CNAME` to your domain.
3. **Enable Pages** — in the repo's Settings → Pages, set the source to
   "GitHub Actions."
4. **Point DNS at GitHub Pages** — add a `CNAME` record for your subdomain
   (e.g. `notes`) pointing to `<your-username>.github.io`.
5. **Start your own `content` branch** — create an orphan `content` branch
   (`git checkout --orphan content && git rm -rf . `) with your own
   `articles/`, `timeline/timeline.json`, `site.json` (title, tagline,
   description, author), `now.json`, and `about.md`, replacing the samples,
   then run `npm run generate:og` to regenerate the default social image
   from your new `site.json`.
6. **Wire up comments and analytics (optional)** — set `googleAnalyticsId`
   (from [Google Analytics](https://analytics.google.com)) and/or
   `commentsSiteKey` (from [freecomments.io](https://freecomments.io)) in
   your `site.json`. Both are optional — omit either one and that feature
   just doesn't render.
7. Push both branches. The workflow builds and deploys automatically on
   every push to either one.

## Project structure

```
src/
├── components/
│   ├── Header.astro          Top nav — pill links, theme toggle
│   ├── ArticleRow.astro      Editorial index-list row (notes listings)
│   ├── FeaturedArticle.astro
│   ├── ShareButtons.astro    X/LinkedIn/Reddit + copy-link, on each note
│   ├── RelatedArticles.astro "Keep reading" — ranked by shared tags/category
│   ├── Comments.astro        Free Comments embed (site.json's commentsSiteKey)
│   ├── GoogleAnalytics.astro gtag.js (site.json's googleAnalyticsId)
│   ├── BackToTop.astro       Small floating scroll-to-top button
│   └── …                     SEO tags, TOC, thread nav, tag pills, etc.
├── content/
│   ├── articles/      Synced from the `content` branch — gitignored here
│   ├── timeline/      Synced from the `content` branch — gitignored here
│   ├── site.json      Synced from the `content` branch — gitignored here
│   ├── now.json       Synced from the `content` branch — gitignored here
│   └── about.md       Synced from the `content` branch — gitignored here
├── content.config.ts  Zod schemas for all five collections
├── layouts/           BaseLayout (header/footer shell) and ArticleLayout (notes)
├── pages/             File-based routing: /notes, /threads, /shelves,
│                      /timeline, /now, /tags, /about
├── styles/            global.css — theme tokens, typography, dark mode
├── utils/
│   ├── content.ts     Content queries (shelves, tags, threads, related notes)
│   ├── seo.ts         JSON-LD and metadata helpers
│   └── site.ts        getSiteConfig()/getNow() — reads site.json/now.json
└── consts.ts          Engine-level config forks set up once (URL, nav, license credit)
```

## License

The **code, design, and template** are [MIT-licensed](./LICENSE), with one
additional condition: if you reuse this template for your own site, you must
keep a small, linked credit to [Zaber's Note](https://notes.zaber.dev) in
your footer. See [LICENSE](./LICENSE) for the exact wording.

The **written articles** are separately licensed — see
[CONTENT-LICENSE.md](./CONTENT-LICENSE.md). In short: the engine is yours to
reuse, the words are not.

## Contributing

Contributions to the engine (not the articles) are welcome — see
[CONTRIBUTING.md](./CONTRIBUTING.md). Please also read the
[Code of Conduct](./CODE_OF_CONDUCT.md). Found a security issue? See
[SECURITY.md](./SECURITY.md) instead of opening a public issue.
