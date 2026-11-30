import { posts } from "../data/site";
import { authors, postMeta } from "../data/extra";

/* each article with its author, date, tags and headings merged in */
export const articles = posts.map((p) => {
  const m = postMeta[p.slug] ?? {};
  return { ...p, ...m, author: authors[m.author] ?? authors.team, tags: m.tags ?? [], headings: m.headings ?? null };
});

export const formatDate = (iso) =>
  iso ? new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(new Date(`${iso}T00:00:00`)) : "";

export const categories = [...new Set(articles.map((a) => a.category))];

/* tags ranked by how many articles use them */
export const topics = Object.entries(
  articles.flatMap((a) => a.tags).reduce((m, t) => ({ ...m, [t]: (m[t] ?? 0) + 1 }), {}),
)
  .sort((a, b) => b[1] - a[1])
  .map(([tag, count]) => ({ tag, count }));

export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
