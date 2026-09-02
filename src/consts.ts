/**
 * Engine-level config only. Personal identity, branding copy, and the /now
 * page live in the `content` branch as data (site.json, now.json) — see
 * src/utils/site.ts — because they're things the site owner edits routinely,
 * not template code. This file holds structural/build-time settings that a
 * fork sets up once: the canonical URL, nav structure, and the license's
 * required attribution credit.
 */

export const SITE = {
  url: "https://notes.zaber.dev",
  repo: "https://github.com/zaber-dev/NotesByZaber",
  locale: "en-US",
  themeColorLight: "#fff8f2",
  themeColorDark: "#0c0c0e",
};

/**
 * Branding override: leave `logo` / `favicon` as `null` to fall back to the
 * GitHub avatar of the account in site.json's `author.github` automatically —
 * set a path (e.g. `/favicon.svg`, which ships in `public/`) to use
 * something else instead.
 */
export const BRANDING: { logo: string | null; favicon: string | null } = {
  logo: null,
  favicon: null,
};

export const NAV_LINKS = [
  { href: "/notes", label: "Notes" },
  { href: "/threads", label: "Threads" },
  { href: "/timeline", label: "Timeline" },
  { href: "/now", label: "Now" },
  { href: "/about", label: "About" },
];

/**
 * The license's required attribution credit (see LICENSE) — deliberately
 * engine-controlled rather than content-branch data, so that swapping in a
 * different content branch can never silently drop it.
 */
export const FOOTER_CREDIT = {
  text: "Design & code originally built for",
  siteName: "Zaber's Note",
  url: "https://notes.zaber.dev",
};

/** Number of words a typical reader gets through per minute, used for reading-time estimates. */
export const WORDS_PER_MINUTE = 220;
