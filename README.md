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

Pushing here runs the `.github/workflows/deploy.yml` on _this_ branch,
which just asks [`main`'s deploy.yml](https://github.com/zaber-dev/NotesByZaber/blob/main/.github/workflows/deploy.yml)
to run via `workflow_dispatch` — GitHub Pages only allows deployments
triggered from `main`, so this branch can't build and deploy directly.
That `main` run then pulls this branch's content back in and rebuilds the
static site.
