import { defineCollection, z } from "astro:content";
import { glob, file } from "astro/loaders";

/**
 * Articles live at `src/content/articles/<category>/<slug>.md`.
 * The folder an article sits in *is* its category — there is no separate
 * `category` frontmatter field to keep in sync. Nested folders become
 * nested categories (`articles/engineering/databases/foo.md` ->
 * category path `engineering/databases`).
 */
const articles = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/articles" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(280),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      featured: z.boolean().default(false),
      /** Groups articles into a reading order, e.g. a multi-part deep dive. */
      series: z
        .object({
          name: z.string(),
          part: z.number().int().positive(),
        })
        .optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** Optional per-article overrides for search/social metadata. */
      seo: z
        .object({
          title: z.string().optional(),
          description: z.string().optional(),
          image: image().optional(),
          noIndex: z.boolean().default(false),
        })
        .default({ noIndex: false }),
    }),
});

/** A single reachable point-in-time entry on the /timeline page. */
const timeline = defineCollection({
  loader: file("./src/content/timeline/timeline.json"),
  schema: z.object({
    date: z.coerce.date(),
    endDate: z.coerce.date().optional(),
    title: z.string(),
    description: z.string().optional(),
    type: z.enum(["work", "education", "project", "writing", "milestone"]),
    link: z.string().url().optional(),
  }),
});

export const collections = { articles, timeline };
