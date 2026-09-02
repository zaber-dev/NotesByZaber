import { getCollection, type CollectionEntry } from "astro:content";
import { WORDS_PER_MINUTE } from "@/consts";

export type Article = CollectionEntry<"articles">;

/** Is this build allowed to include drafts? Only in local `astro dev`. */
const includeDrafts = import.meta.env.DEV;

/**
 * The article's category path, derived purely from where the file lives
 * on disk — e.g. an entry at `engineering/databases/indexing.md` has the
 * category path `["engineering", "databases"]`.
 */
export function getCategoryPath(article: Article): string[] {
  return article.id.split("/").slice(0, -1);
}

export function getCategorySlug(article: Article): string {
  return getCategoryPath(article).join("/");
}

/** Human-friendly label for a category slug segment: "dev-tools" -> "Dev Tools". */
export function formatCategoryLabel(segment: string): string {
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function getSlug(article: Article): string {
  const parts = article.id.split("/");
  return parts[parts.length - 1];
}

export function getArticleUrl(article: Article): string {
  return `/notes/${article.id}`;
}

export function getCategoryUrl(categorySlug: string): string {
  return `/shelves/${categorySlug}`;
}

export function getSeriesUrl(seriesSlug: string): string {
  return `/threads/${seriesSlug}`;
}

/** All published articles (drafts excluded outside of dev), newest first. */
export async function getAllArticles(): Promise<Article[]> {
  const all = await getCollection("articles", ({ data }) => includeDrafts || !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getFeaturedArticles(): Promise<Article[]> {
  const all = await getAllArticles();
  return all.filter((a) => a.data.featured);
}

export async function getArticlesByCategory(categorySlug: string): Promise<Article[]> {
  const all = await getAllArticles();
  return all.filter((a) => getCategorySlug(a) === categorySlug);
}

export async function getAllCategories(): Promise<string[]> {
  const all = await getAllArticles();
  const set = new Set(all.map(getCategorySlug).filter(Boolean));
  return [...set].sort();
}

export interface CategoryNode {
  segment: string;
  slug: string;
  label: string;
  count: number;
  children: CategoryNode[];
}

/** Nested shelf tree mirroring the on-disk folder structure, for the sidebar explorer. */
export async function getCategoryTree(): Promise<CategoryNode[]> {
  const all = await getAllArticles();
  const root: CategoryNode[] = [];

  function findOrCreate(nodes: CategoryNode[], segment: string, slug: string): CategoryNode {
    let node = nodes.find((n) => n.segment === segment);
    if (!node) {
      node = { segment, slug, label: formatCategoryLabel(segment), count: 0, children: [] };
      nodes.push(node);
    }
    return node;
  }

  for (const article of all) {
    let nodes = root;
    let slugAcc = "";
    for (const segment of getCategoryPath(article)) {
      slugAcc = slugAcc ? `${slugAcc}/${segment}` : segment;
      const node = findOrCreate(nodes, segment, slugAcc);
      node.count += 1;
      nodes = node.children;
    }
  }

  const sortTree = (nodes: CategoryNode[]) => {
    nodes.sort((a, b) => a.label.localeCompare(b.label));
    nodes.forEach((n) => sortTree(n.children));
  };
  sortTree(root);
  return root;
}

export async function getArticlesByTag(tag: string): Promise<Article[]> {
  const all = await getAllArticles();
  return all.filter((a) => a.data.tags.includes(tag));
}

export async function getAllTags(): Promise<{ tag: string; count: number }[]> {
  const all = await getAllArticles();
  const counts = new Map<string, number>();
  for (const article of all) {
    for (const tag of article.data.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

/** Ordered parts of a series, sorted by their declared `part` number. */
export async function getSeriesArticles(seriesName: string): Promise<Article[]> {
  const all = await getAllArticles();
  return all
    .filter((a) => a.data.series?.name === seriesName)
    .sort((a, b) => (a.data.series?.part ?? 0) - (b.data.series?.part ?? 0));
}

/** URL-safe identifier for a series name, e.g. "Building a Cache" -> "building-a-cache". */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function getAllSeries(): Promise<{ name: string; slug: string; count: number }[]> {
  const all = await getAllArticles();
  const counts = new Map<string, number>();
  for (const article of all) {
    const name = article.data.series?.name;
    if (name) counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, slug: slugify(name), count }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

/** Resolve a series slug (from a URL param) back to its display name. */
export async function getSeriesNameBySlug(slug: string): Promise<string | null> {
  const series = await getAllSeries();
  return series.find((s) => s.slug === slug)?.name ?? null;
}

/** Previous/next part within the same series, for in-article navigation. */
export async function getSeriesNeighbors(
  article: Article,
): Promise<{ prev: Article | null; next: Article | null }> {
  if (!article.data.series) return { prev: null, next: null };
  const parts = await getSeriesArticles(article.data.series.name);
  const index = parts.findIndex((a) => a.id === article.id);
  return {
    prev: index > 0 ? parts[index - 1] : null,
    next: index >= 0 && index < parts.length - 1 ? parts[index + 1] : null,
  };
}

/**
 * Other articles worth reading next: ranked by shared tags (weighted
 * highest), then by being in the same category, then by recency. Falls
 * back to the most recent other articles if nothing scores above zero.
 */
export async function getRelatedArticles(article: Article, limit = 3): Promise<Article[]> {
  const all = await getAllArticles();
  const categorySlug = getCategorySlug(article);
  const tags = new Set(article.data.tags);

  const scored = all
    .filter((a) => a.id !== article.id)
    .map((a) => {
      const sharedTags = a.data.tags.filter((tag) => tags.has(tag)).length;
      const sameCategory = getCategorySlug(a) === categorySlug && categorySlug !== "" ? 1 : 0;
      return { article: a, score: sharedTags * 2 + sameCategory };
    })
    .sort(
      (a, b) => b.score - a.score || b.article.data.date.valueOf() - a.article.data.date.valueOf(),
    );

  return scored.slice(0, limit).map((s) => s.article);
}

export function estimateReadingTime(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export function formatDateShort(date: Date): string {
  return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

export function toISODate(date: Date): string {
  return date.toISOString().split("T")[0];
}
