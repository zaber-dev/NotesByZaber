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

/**
 * Site identity and personal branding — who's writing, and what the site is
 * called. This is data the site owner edits, not engine code, so it lives on
 * the `content` branch alongside articles/timeline, not in src/consts.ts.
 */
const site = defineCollection({
  loader: file("./src/content/site.json"),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    description: z.string(),
    author: z.object({
      name: z.string(),
      bio: z.string(),
      email: z.string().email(),
      linkedin: z.string().url(),
      github: z.string().url(),
      website: z.string().url(),
    }),
    /** Google Analytics measurement ID (e.g. "G-XXXXXXXXXX"). Omit to disable. */
    googleAnalyticsId: z.string().optional(),
    /** Free Comments (freecomments.io) site key. Omit to hide comments. */
    commentsSiteKey: z.string().optional(),
  }),
});

/** The /now page — a short, dated statement, updated by hand every so often. */
const now = defineCollection({
  loader: file("./src/content/now.json"),
  schema: z.object({
    updated: z.coerce.date(),
    items: z.array(z.string()),
  }),
});

/** The long-form body of the /about page, written in the author's own voice. */
const about = defineCollection({
  loader: glob({ pattern: "about.md", base: "./src/content" }),
});

export const collections = { articles, timeline, site, now, about };
