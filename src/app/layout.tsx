import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import type { MegaMenuData } from "@/components/navigation/MegaMenu";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { JsonLd } from "@/components/seo/JsonLd";
import { getFeaturedProjects } from "@/data/projects";
import { publishedBlogArticles } from "@/data/legacy-articles";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

/**
 * Resolve the navigation mega-menu's content on the server.
 *
 * The menu is a client component in this layout, so importing the projects and
 * articles data inside it would bundle both full datasets (5 MB) as JavaScript
 * on every page of the site. Selecting the six records the menu shows, here on
 * the server, keeps the rest out of the browser entirely.
 */
function getMegaMenuData(): MegaMenuData {
  return {
    featured: getFeaturedProjects()
      .slice(0, 3)
      .map((p) => ({
        id: p.id,
        slug: p.slug,
        title: p.title,
        thumbnail: p.thumbnail,
        industry: p.industry,
        platform: p.platform,
        featuredOrder: p.featuredOrder,
        hasCritical: p.issues.some((issue) => issue.severity === "critical"),
      })),
    latestPosts: publishedBlogArticles()
      .slice(0, 3)
      .map((a) => ({
        slug: a.slug,
        title: a.title,
        category: a.category,
        heroImage: a.heroImage,
        publishedAt: a.publishedAt,
        readingTime: a.readingTime,
        articleType: a.articleType,
      })),
  };
}

const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-FQM62EBQRD";

/**
 * Site-wide entity graph.
 *
 * Search engines read these nodes to answer "who is this site, who is behind
 * it, and what do they sell" — the difference between ranking as an anonymous
 * page and ranking as a recognised entity. Page-level schema (Article,
 * BreadcrumbList, FAQPage, ItemList) is layered on top per route.
 */
const entityGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      description:
        "Independent QA consultancy testing Shopify and Shopify Plus storefronts: functional, checkout, responsive, accessibility and performance testing.",
      knowsAbout: [
        "Shopify QA",
        "Shopify Plus",
        "E-commerce quality assurance",
        "Checkout testing",
        "Conversion rate optimisation",
        "Accessibility testing",
        "Core Web Vitals",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description:
        "QA case studies from audited storefronts and enterprise technology analysis — NVIDIA's 2026 silicon cycle, the Microsoft Outlook transition, Copilot in Outlook, email security and passkeys — through a quality-assurance lens.",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "ABDULREHMAN",
      jobTitle: "Founder & QA Lead",
      url: absoluteUrl("/about"),
      worksFor: { "@id": `${SITE_URL}/#organization` },
      knowsAbout: [
        "Shopify quality assurance",
        "Checkout testing",
        "Responsive testing",
        "Accessibility auditing",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: `${SITE_NAME} — Shopify QA Audits`,
      url: absoluteUrl("/audit"),
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
      areaServed: "Worldwide",
      serviceType: [
        "Shopify store QA audit",
        "Shopify Plus checkout testing",
        "E-commerce accessibility testing",
        "Conversion rate optimisation audit",
      ],
      provider: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "ABDULREHMAN — Shopify QA Specialist & Enterprise Tech Blog",
    template: "%s | QA Specialist",
  },
  description:
    "Premium Quality Assurance for Shopify and Shopify Plus stores. 100+ stores tested. Functional, responsive, checkout, and accessibility QA.",
  // Resolve relative canonicals against the same origin the sitemap, robots
  // and structured data already publish (production-first, never localhost).
  metadataBase: new URL(SITE_URL),
  // Deliberately no default `canonical` here. A layout-level canonical is
  // inherited by every route that does not set its own, so a page that forgot
  // one would silently tell Google "the canonical version of me is the
  // homepage" — and get dropped from the index. Each page owns its canonical.
  alternates: {
    types: {
      "application/rss+xml": [
        { url: "/feed.xml", title: "ABDULREHMAN — Blog RSS feed" },
      ],
    },
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: SITE_URL,
    title: "ABDULREHMAN — Shopify QA Specialist & Enterprise Tech Blog",
    description:
      "I find what your store gets wrong before your customers do. 100+ stores tested. 20 Shopify Plus projects. Plus enterprise tech analysis: NVIDIA, Microsoft Outlook, Copilot, email security.",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "ABDULREHMAN — Shopify QA Specialist & Enterprise Tech Blog",
    description: "I find what your store gets wrong before your customers do.",
  },
  authors: [{ name: "ABDULREHMAN", url: absoluteUrl("/about") }],
  creator: "ABDULREHMAN",
  publisher: SITE_NAME,
  category: "Quality Assurance",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  // Google Search Console ownership verification (HTML meta tag method).
  // The companion DNS TXT-record method is documented in docs/google-site-verification.md
  verification: {
    google: "sFCobwdgJ47jkotq4vkO_mTo13ORcuoajMbTo7Y_O_A",
  },
};

const megaMenuData = getMegaMenuData();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4078729434854717"
          crossOrigin="anonymous"
        />
        {/* Brand fonts load progressively: exact type when online,
            graceful system-font fallback when offline. */}
        <meta name="theme-color" content="#F5F3ED" />
        {/* VOID//FLUX brand mark — custom AR vector emblem, favicon + iOS home-screen icon */}
        <link rel="icon" type="image/svg+xml" href="/logo/void-flux-ar.svg" />
        <link rel="preconnect" href="https://raw.githubusercontent.com" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=optional"
          rel="stylesheet"
        />
        {/* Above-the-fold media is preloaded so the showreel poster is
            already decoded at first paint — no pop-in flash on open. */}
        <link rel="preload" as="image" href="/images/showreel-poster.jpg" fetchPriority="high" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('qa-theme');
                  if (theme !== 'light' && theme !== 'dark') {
                    // Site default is light, regardless of the system scheme.
                    // A saved choice in localStorage always wins.
                    theme = 'light';
                  }
                  document.documentElement.setAttribute('data-theme', theme);
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body style={{ fontFamily: "var(--font-sans)" }}>
        <JsonLd data={entityGraph} />
        <ThemeProvider>
          <SiteChrome megaData={megaMenuData}>{children}</SiteChrome>
        </ThemeProvider>
        <Analytics />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
