# Contributing

Thanks for taking the time to contribute. This repository is both a personal
blog and an open-source template, split across two branches: `main` (the
Astro engine — code, components, build tooling) and `content` (just the
article `.md`/`.json` files). Contributions to the **engine** are welcome
here on `main`. Contributions that add or edit **article content** are
generally not — that's the `content` branch, and the writing is
personal — see [CONTENT-LICENSE.md](./CONTENT-LICENSE.md).

## What's welcome

- Bug fixes (broken layouts, incorrect SEO output, build failures)
- Accessibility improvements
- Performance improvements
- Documentation improvements
- New, opt-in features that fit the project's scope (e.g. a new content
  collection type, an additional structured-data field)

## What's not

- Pull requests that add, edit, or remove article text (that's the
  `content` branch, not `main`, and isn't open to outside contributions)
- Large rewrites or framework swaps without a prior discussion — open an
  issue first so we don't duplicate effort or diverge on direction

## Development setup

```bash
git clone https://github.com/zaber-dev/NotesByZaber.git
cd NotesByZaber
npm install
npm run sync:content   # pulls sample articles from the `content` branch
npm run dev
```

The site runs at `http://localhost:4321`. See the [README](./README.md#two-branches-engine-and-content)
for how the `main`/`content` split works.

Useful scripts:

| Command                | Purpose                                                                                      |
| ---------------------- | -------------------------------------------------------------------------------------------- |
| `npm run dev`          | Local dev server with hot reload                                                             |
| `npm run build`        | Type-check and build the production site to `dist/`                                          |
| `npm run preview`      | Preview the production build locally                                                         |
| `npm run check`        | Run `astro check` (types + diagnostics)                                                      |
| `npm run format`       | Format the codebase with Prettier                                                            |
| `npm run generate:og`  | Regenerate the default social share image from `src/content/site.json`                       |
| `npm run sync:content` | Pull `src/content/{articles,timeline,site.json,now.json,about.md}` from the `content` branch |

## Before opening a pull request

1. Run `npm run format` and `npm run build` — both should pass cleanly.
2. Keep the change focused. Small, reviewable PRs get merged faster.
3. Describe _why_ the change is needed, not just what it does.

## Reporting bugs / requesting features

Use the issue templates. Include reproduction steps for bugs, and the
motivating use case for feature requests.

## Code style

- TypeScript, strict mode — avoid `any`.
- Components stay small and composable; prefer plain CSS variables and
  Tailwind utility classes over new abstractions.
- No new runtime dependencies for something a few lines of code can do.
