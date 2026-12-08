import type { NextConfig } from "next";
import { retiredRedirects } from "./src/lib/retired-paths";

const nextConfig: NextConfig = {
  /**
   * Retired blog URLs answer with a permanent redirect (308) instead of a 404.
   *
   * The curated blog set replaced ~350 slugs that Google had already crawled.
   * Left as 404s they accumulate as crawl errors in Search Console, so they are
   * pointed at the blog index (articles) or the Technology hub (the only
   * category hub still rendered). See src/lib/retired-paths.ts for the list and
   * the maintenance rules.
   *
   * `retiredRedirects` is fed an empty set here because the list is generated
   * without published slugs; the safety net (never redirect a live post) is
   * asserted in src/lib/retired-paths.test.ts. No path aliases are used on
   * purpose: this file is loaded outside the bundler.
   */
  async redirects() {
    return retiredRedirects([]);
  },
  // Allows the Arena/e2b sandbox preview host to load dev resources
  // (HMR websocket) without affecting production builds.
  allowedDevOrigins: ["*.e2b.app"],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
      },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
