import { createHash } from "node:crypto";

/**
 * Central site configuration. Fork this file to re-brand the site —
 * nothing else in the codebase should need to change.
 */

export const SITE = {
  title: "Zaber's Note",
  tagline: "Things I've learned, built, broken, questioned, and figured out",
  description:
    "A personal engineering notebook — essays and field notes on software, product, and the occasional life lesson, by Md Mahedi Zaman Zaber.",
  url: "https://notes.zaber.dev",
  repo: "https://github.com/zaber-dev/NotesByZaber",
  locale: "en-US",
  themeColorLight: "#fff8f2",
  themeColorDark: "#0c0c0e",
};

export const AUTHOR = {
  name: "Md Mahedi Zaman Zaber",
  shortName: "Zaber",
  bio: "Product-minded full-stack engineer, building things at the intersection of code and craft.",
  email: "mahedizaber51@gmail.com",
  twitter: "https://twitter.com/zaberdev",
  github: "https://github.com/zaber-dev",
  website: "https://zealtyro.com",
};

/**
 * Branding defaults, kept explicit and easy to override. Leave `logo` /
 * `favicon` as `null` to fall back to the GitHub avatar of the account in
 * `AUTHOR.github` automatically — set a path (e.g. `/favicon.svg`, which
 * ships in `public/`) to use something else instead.
 */
const BRANDING: { logo: string | null; favicon: string | null } = {
  logo: null,
  favicon: null,
};

const githubUsername = AUTHOR.github.split("/").filter(Boolean).pop()!;
const githubAvatarUrl = `https://github.com/${githubUsername}.png?size=200`;

export const LOGO_URL = BRANDING.logo ?? githubAvatarUrl;
export const FAVICON_URL = BRANDING.favicon ?? githubAvatarUrl;

/** Gravatar, keyed by `AUTHOR.email` — update your image at gravatar.com, no redeploy needed. */
function gravatarUrl(email: string, size = 200): string {
  const hash = createHash("md5").update(email.trim().toLowerCase()).digest("hex");
  return `https://www.gravatar.com/avatar/${hash}?s=${size}&d=identicon&r=pg`;
}

export const AUTHOR_AVATAR_URL = gravatarUrl(AUTHOR.email);

export const NAV_LINKS = [
  { href: "/notes", label: "Notes" },
  { href: "/threads", label: "Threads" },
  { href: "/timeline", label: "Timeline" },
  { href: "/now", label: "Now" },
  { href: "/about", label: "About" },
];

/**
 * The /now page — a short, dated statement of what's currently going on.
 * A convention from nownownow.com: update it every so often, don't overthink it.
 */
export const NOW = {
  updated: "2026-09-01",
  items: [
    "Building the engine behind this site — an Astro template for people who'd rather write Markdown than fight a CMS.",
    "Working through a distributed-systems reading list; the cache series in /notes is a byproduct of that.",
    "Open to interesting conversations about product engineering — reach out via the links below.",
  ],
};

export const FOOTER_CREDIT = {
  text: "Design & code originally built for",
  siteName: "Zaber's Note",
  url: "https://notes.zaber.dev",
};

/** Number of words a typical reader gets through per minute, used for reading-time estimates. */
export const WORDS_PER_MINUTE = 220;
