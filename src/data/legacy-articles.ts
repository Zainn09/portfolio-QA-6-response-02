import type { BlogArticle } from "@/data/articles";
import { getAllArticles } from "@/data/articles";
import { techOutlookArticles } from "@/data/tech-outlook-articles";
import { qaGuidesArticles } from "@/data/qa-guides-articles";
import { staticBlogPosts } from "@/data/blogs";
import { editorialArticles } from "@/data/editorial-articles";

/** The 8 legacy hand-written posts, mapped onto the same article shape. */
export const legacyArticles: BlogArticle[] = staticBlogPosts.map((p, i) => ({
  id: 9000 + i,
  title: p.title,
  slug: p.slug,
  excerpt: p.excerpt ?? p.title,
  articleType: (p.category.includes("AI") ? "insight" : "guide") as BlogArticle["articleType"],
  category: p.category.includes("AI") ? "AI Commerce" : p.category.includes("Checkout") ? "CRO" : "UX & Performance",
  tags: [p.category],
  projectSlug: "",
  projectTitle: "",
  primaryKeyword: p.title,
  searchIntent: "informational",
  // These static posts carry their own SEO title/description (the "| …"
  // brand-suffix era); use them instead of the display title — and emit
  // them verbatim (absolute) since they are complete titles already.
  metaTitle: p.seoTitle,
  titleAbsolute: true,
  metaDescription: p.seoDescription,
  heroImage: "",
  heroAlt: p.title,
  author: "ABDULREHMAN",
  authorRole: "Founder & QA Lead",
  publishedAt: p.publishedAt,
  readingTime: p.readMinutes,
  featured: Boolean(p.trending),
  body: [{ type: "html", html: p.content }],
  faq: [],
}));

/** Every article on the site — generated matrix first-class, legacy posts included. */
export const allBlogArticles = (): BlogArticle[] =>
  [...getAllArticles(), ...legacyArticles, ...editorialArticles, ...techOutlookArticles, ...qaGuidesArticles].sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
  );

/**
 * The blogs currently published on the site: the 10-article Technology
 * series (NVIDIA 2026, the Microsoft Outlook transition, Copilot in Outlook,
 * enterprise email security, passkeys). Everything else in the git data —
 * the generated article matrix, the legacy posts and the older editorial
 * series — is unpublished: not listed on /blogs, not linked, not in the
 * sitemap or feed, and its detail routes 404.
 *
 * Publication is by date order (newest first) so the feed, index and
 * "latest posts" surfaces all read from the same source of truth.
 */
export const publishedBlogArticles = (): BlogArticle[] =>
  [...techOutlookArticles, ...qaGuidesArticles].sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
  );

/**
 * The articles a /blogs/category/<slug> hub lists. Only published blogs are
 * ever listed; a category with no published articles renders an empty hub
 * (the retired six categories 404 upstream because they are no longer in
 * ARTICLE_CATEGORIES).
 */
export const getCategoryArticles = (name: string): BlogArticle[] =>
  publishedBlogArticles().filter((a) => a.category === name);

/** Search across the published blogs only (the Technology series). */
export const searchAllArticles = (q: string): BlogArticle[] => {
  const needle = q.trim().toLowerCase();
  if (!needle) return [];
  return publishedBlogArticles().filter(
    (a) =>
      a.title.toLowerCase().includes(needle) ||
      a.excerpt.toLowerCase().includes(needle) ||
      a.category.toLowerCase().includes(needle) ||
      a.tags.some((t) => t.toLowerCase().includes(needle)) ||
      a.body.some((b) => "text" in b && b.text.toLowerCase().includes(needle))
  );
};
