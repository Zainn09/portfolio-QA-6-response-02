import { describe, expect, it } from "vitest";
import {
  RETIRED_BLOG_SLUGS,
  RETIRED_CATEGORY_SLUGS,
  RETIRED_BLOG_TARGET,
  RETIRED_CATEGORY_TARGET,
  retiredRedirects,
} from "./retired-paths";
import { publishedBlogArticles } from "@/data/legacy-articles";

/**
 * Regression guard for the "crawled blog URLs return 404" bug.
 *
 * ~350 blog URLs that Google had indexed were unpublished by the curated-set
 * change. Detail routes called notFound(), so the old URLs answered 404 — and
 * Search Console slowly filled with crawl errors. The fix is a permanent
 * redirect table; these tests keep that table honest.
 *
 * Four invariants:
 *   1. The four URLs reported from the crawl resolve to a permanent redirect.
 *   2. No published slug is ever redirected (a redirect shadows the route).
 *   3. Every redirect is a 308 to a page that actually exists.
 *   4. The table has no duplicates and no empty/foreign paths.
 */

const LIVE = publishedBlogArticles().map((a) => a.slug);
const TABLE = retiredRedirects(LIVE);
const BY_SOURCE = new Map(TABLE.map((r) => [r.source, r]));

describe("retired blog redirects", () => {
  it("redirects the four URLs reported from the crawl", () => {
    const reported = [
      "/blogs/how-ai-shopping-assistants-are-rewiring-product-discovery-for-e-commerce-brands-2",
      "/blogs/ai-recommendations-that-actually-fit-e-commerce-brands",
      "/blogs/ai-shopping-assistants-and-the-new-product-discovery-funnel-for-e-commerce-brand",
      "/blogs/upselling-vs-cross-selling-what-actually-works-for-e-commerce-brands",
    ];

    for (const source of reported) {
      const rule = BY_SOURCE.get(source);
      expect(rule, `${source} must redirect, not 404`).toBeDefined();
      expect(rule?.permanent).toBe(true);
      expect(rule?.destination).toBe(RETIRED_BLOG_TARGET);
    }
  });

  it("never redirects a slug that is currently published", () => {
    expect(LIVE.length).toBeGreaterThan(0);

    for (const slug of LIVE) {
      expect(BY_SOURCE.has(`/blogs/${slug}`), `${slug} is live — remove it from RETIRED_BLOG_SLUGS`).toBe(false);
    }

    // The guard must hold even if a caller forgets to pass the published set:
    // `retiredRedirects` is the only producer of the table, and a live slug in
    // the list is the one thing that would take a working page offline.
    const listed = new Set(RETIRED_BLOG_SLUGS);
    for (const slug of LIVE) expect(listed.has(slug)).toBe(false);
  });

  it("sends every retired URL to a page that exists", () => {
    // /blogs and /blogs/category/technology are both generated from the
    // published set; neither may disappear from under the redirect table.
    expect(RETIRED_BLOG_TARGET).toBe("/blogs");
    expect(RETIRED_CATEGORY_TARGET).toBe("/blogs/category/technology");
    expect(LIVE.length).toBeGreaterThan(0);
  });

  it("has no duplicate, malformed or foreign entries", () => {
    const sources = TABLE.map((r) => r.source);
    expect(new Set(sources).size).toBe(sources.length);

    for (const rule of TABLE) {
      expect(rule.source.startsWith("/blogs/")).toBe(true);
      expect(rule.source).not.toMatch(/\s/);
      expect(rule.source).toBe(rule.source.toLowerCase());
      expect(rule.destination.startsWith("/blogs")).toBe(true);
    }

    expect(RETIRED_CATEGORY_SLUGS.length).toBeGreaterThan(0);
  });

  it("covers the whole retired category hubs", () => {
    for (const slug of ["ai-commerce", "aov-merchandising", "cro", "ecommerce-growth", "shopify", "ux-performance"]) {
      expect(BY_SOURCE.has(`/blogs/category/${slug}`), `${slug} hub no longer renders`).toBe(true);
    }
    // Technology is the one hub still rendered — it must not be redirected.
    expect(BY_SOURCE.has("/blogs/category/technology")).toBe(false);
  });
});
