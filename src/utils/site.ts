import { createHash } from "node:crypto";
import { getEntry } from "astro:content";

export interface Author {
  name: string;
  bio: string;
  email: string;
  linkedin: string;
  github: string;
  website: string;
}

export interface SiteConfig {
  title: string;
  tagline: string;
  description: string;
  author: Author;
  googleAnalyticsId?: string;
  commentsSiteKey?: string;
}

/** Site identity + author info, from the `content` branch's site.json. */
export async function getSiteConfig(): Promise<SiteConfig> {
  const entry = await getEntry("site", "site");
  if (!entry) {
    throw new Error(
      "Missing site.json on the content branch. Run `npm run sync:content` and make sure " +
        "the content branch has a site.json with { title, tagline, description, author }.",
    );
  }
  return entry.data;
}

/** The /now page contents, from the `content` branch's now.json. */
export async function getNow() {
  const entry = await getEntry("now", "now");
  if (!entry) {
    throw new Error(
      "Missing now.json on the content branch. Run `npm run sync:content` and make sure " +
        "the content branch has a now.json with { updated, items }.",
    );
  }
  return entry.data;
}

/** Gravatar, keyed by email — update your image at gravatar.com, no redeploy needed. */
export function gravatarUrl(email: string, size = 200): string {
  const hash = createHash("md5").update(email.trim().toLowerCase()).digest("hex");
  return `https://www.gravatar.com/avatar/${hash}?s=${size}&d=identicon&r=pg`;
}

function githubUsername(githubUrl: string): string {
  return githubUrl.split("/").filter(Boolean).pop()!;
}

/**
 * Site logo / favicon default: the author's GitHub avatar, unless overridden
 * in `BRANDING` (src/consts.ts).
 */
export function githubAvatarUrl(githubUrl: string, size = 200): string {
  return `https://github.com/${githubUsername(githubUrl)}.png?size=${size}`;
}
