import type { MetadataRoute } from "next";
import { ARTICLE_CATEGORIES } from "@/data/articles";
import { getCategoryArticles, publishedBlogArticles } from "@/data/legacy-articles";
import { servicePages } from "@/data/services";
import { categorySlug } from "@/components/blog/categories";
import { PAGE_SIZE } from "@/components/blog/BlogIndex";
import { absoluteUrl } from "@/lib/site";

/**
 * Full XML sitemap — every crawlable page on the site:
 *
 *   • 7 core pages            (/, /blogs, /audit, /about, /contact, /privacy, /terms)
 *   • 10 service pages        (/shopify-qa-testing, /shopify-plus-qa, …)
 *   • 1 topic hub             (/blogs/category/technology)
 *   • 12 published blog posts (/blogs/[slug] — the Technology series
 *                            and the two practical QA guides)
 *
 * Deliberately absent: every /work case study (kept live as portfolio pages,
 * out of the index by choice) and the unpublished blog corpus — the generated
 * matrix, legacy posts and retired editorial series 404 and must not be
 * advertised.
 *
 * Pagination ranges are derived from the exact same data sources the pages
 * themselves use, so the sitemap can never advertise a URL that 404s.
 *
 * `<lastmod>` is taken from real content timestamps (publish dates) rather
 * than the build clock. Google discounts lastmod values that change on every
 * deploy, so an honest date is worth more than a fresh one.
 */

type Entry = MetadataRoute.Sitemap[number];

/** Pages that exist as static routes, with their relative SEO weight. */
const CORE_PAGES: { path: string; changeFrequency: Entry["changeFrequency"]; priority: number }[] = [
  { path: "/", changeFrequency: "daily", priority: 1 },
  { path: "/blogs", changeFrequency: "daily", priority: 0.9 },
  { path: "/audit", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];

const parseDate = (iso?: string): Date | undefined => {
  if (!iso) return undefined;
  const t = Date.parse(iso);
  return Number.isNaN(t) ? undefined : new Date(t);
};

/**
 * Hero images, where they exist (legacy posts have none).
 * Image sitemaps require absolute URLs, so same-origin paths like
 * `/images/case-studies/...` are resolved against the live domain.
 */
const imagesOf = (heroImage?: string): string[] | undefined => {
  const src = heroImage?.trim();
  if (!src) return undefined;
  return [absoluteUrl(src)];
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // The published blog corpus only (the Technology series), newest first.
  // Unpublished git articles and /admin-editor posts are deliberately
  // excluded: they are not linked from anywhere and must not be indexed.
  const posts = publishedBlogArticles();

  const newestPost = posts.length ? parseDate(posts[0].publishedAt) : undefined;

  /* ── Core pages ───────────────────────────────────────────────────────── */
  const coreRoutes: Entry[] = CORE_PAGES.map((page) => ({
    url: absoluteUrl(page.path),
    // Index pages change whenever new content lands; legal pages don't.
    lastModified:
      page.path === "/" || page.path === "/blogs" ? newestPost : undefined,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  /* ── Service landing pages ────────────────────────────────────────────── */
  // Commercial-intent pages, so they sit just below the core navigation in
  // priority. Not date-tracked: they are evergreen and change by revision.
  const serviceRoutes: Entry[] = servicePages.map((s) => ({
    url: absoluteUrl(`/${s.slug}`),
    changeFrequency: "monthly",
    priority: s.slug === "shopify-qa-testing" || s.slug === "ecommerce-qa-testing" ? 0.9 : 0.8,
  }));

  /* ── Blog index pagination (/blogs/page/2 … n) ─────────────────────────── */
  const blogIndexPages = Math.ceil(posts.length / PAGE_SIZE);
  const blogPaginationRoutes: Entry[] = [];
  for (let page = 2; page <= blogIndexPages; page++) {
    const first = posts[(page - 1) * PAGE_SIZE];
    blogPaginationRoutes.push({
      url: absoluteUrl(`/blogs/page/${page}`),
      lastModified: first ? parseDate(first.publishedAt) : undefined,
      changeFrequency: "weekly",
      priority: 0.4,
    });
  }

  /* ── Topic hubs + their pagination ────────────────────────────────────── */
  const categoryRoutes: Entry[] = [];
  for (const category of ARTICLE_CATEGORIES) {
    const slug = categorySlug(category);
    // Established hubs slice the generated matrix; new hand-written clusters
    // (e.g. Technology) have no matrix articles and list their own series.
    const inCategory = getCategoryArticles(category);
    const newestInCategory = inCategory.length
      ? parseDate(inCategory[0].publishedAt)
      : undefined;

    categoryRoutes.push({
      url: absoluteUrl(`/blogs/category/${slug}`),
      lastModified: newestInCategory,
      changeFrequency: "weekly",
      priority: 0.75,
    });

    const pages = Math.ceil(inCategory.length / PAGE_SIZE);
    for (let page = 2; page <= pages; page++) {
      const first = inCategory[(page - 1) * PAGE_SIZE];
      categoryRoutes.push({
        url: absoluteUrl(`/blogs/category/${slug}/page/${page}`),
        lastModified: first ? parseDate(first.publishedAt) : undefined,
        changeFrequency: "weekly",
        priority: 0.35,
      });
    }
  }

  /* ── Blog articles ────────────────────────────────────────────────────── */
  const blogRoutes: Entry[] = posts.map((a) => ({
    url: absoluteUrl(`/blogs/${a.slug}`),
    lastModified: parseDate(a.publishedAt),
    changeFrequency: "monthly",
    priority: a.featured ? 0.8 : 0.7,
    images: imagesOf(a.heroImage),
  }));

  return [
    ...coreRoutes,
    ...serviceRoutes,
    ...blogPaginationRoutes,
    ...categoryRoutes,
    ...blogRoutes,
  ];
}
