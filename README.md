# content

Article content for [Zaber's Note](https://notes.zaber.dev) — nothing but
`.md` and `.json` files, no engine code. This branch exists separately from
`main` so that publishing an article is just a commit here.

- `articles/` — one Markdown file per article, organized into folders that
  double as categories. See the [main README](https://github.com/zaber-dev/NotesByZaber/blob/main/README.md#writing-an-article)
  for the frontmatter schema.
- `timeline/timeline.json` — the flat array of dated entries behind
  `/timeline`.
- `site.json` — site title, tagline, description, author info (name, bio,
  email, social links), and optional `googleAnalyticsId` / `commentsSiteKey`
  (each omittable to disable that feature).
- `now.json` — the dated list of items behind the `/now` page.
- `about.md` — the narrative body of the `/about` page, in Markdown.

Pushing here triggers [`.github/workflows/deploy.yml`](https://github.com/zaber-dev/NotesByZaber/blob/main/.github/workflows/deploy.yml)
on `main`, which pulls this branch in and rebuilds the static site.
