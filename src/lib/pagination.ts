import { getCollection, type CollectionEntry } from 'astro:content';

/** How many posts each archive page lists (category pages, and author pages later). */
export const POSTS_PER_PAGE = 12;

type Article = CollectionEntry<'articles'>;

export interface ArchivePage {
  articles: Article[];
  currentPage: number;
  totalPages: number;
}

/** Newest first, by last updated date, falling back to the publish date. */
export function sortArticles(articles: Article[]): Article[] {
  return [...articles].sort(
    (a, b) => (b.data.updatedDate || b.data.pubDate).getTime() - (a.data.updatedDate || a.data.pubDate).getTime()
  );
}

/** Sorts the articles and splits them into pages. Always returns at least one (possibly empty) page. */
export function paginateArticles(articles: Article[]): ArchivePage[] {
  const sorted = sortArticles(articles);
  const totalPages = Math.max(1, Math.ceil(sorted.length / POSTS_PER_PAGE));

  return Array.from({ length: totalPages }, (_, i) => ({
    articles: sorted.slice(i * POSTS_PER_PAGE, (i + 1) * POSTS_PER_PAGE),
    currentPage: i + 1,
    totalPages,
  }));
}

/**
 * URL for a page of an archive. Page 1 is the archive itself (`/guides/`), later pages
 * live under `/guides/page/2/`. There is no `/page/1/`.
 */
export function pageUrl(baseUrl: string, page: number): string {
  return page <= 1 ? baseUrl : `${baseUrl}page/${page}/`;
}

/** All articles in one category, such as "Home Security Systems". */
export function getCategoryArticles(category: string): Promise<Article[]> {
  return getCollection('articles', ({ data }) => data.category === category);
}

/** All articles written by one author, by their id in authors.json, such as "ben-smith". */
export function getAuthorArticles(authorId: string): Promise<Article[]> {
  return getCollection('articles', ({ data }) => data.author === authorId);
}

/** An author's page: "ben-smith" becomes "/author/ben-smith/". */
export function authorUrl(authorId: string): string {
  return `/author/${authorId}/`;
}

/** The URL slug for a category: "Home Security Systems" becomes "home-security-systems". */
export function categorySlug(category: string): string {
  return category.toLowerCase().replace(/\s+/g, '-');
}
