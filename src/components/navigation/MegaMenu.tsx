"use client";

import React from "react";
import Link from "next/link";
import {
  Accessibility,
  ArrowRight,
  ArrowUpRight,
  Bug,
  ClipboardCheck,
  Compass,
  CreditCard,
  Eye,
  Gauge,
  Hammer,
  Map,
  MonitorSmartphone,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Store,
  ShoppingBag,
  Sparkles,
  Wrench,
  TrendingUp,
} from "lucide-react";
import styles from "./MegaMenu.module.css";
/**
 * Data the menu actually renders, resolved on the server.
 *
 * Why it is passed in rather than imported: this is a client component, and
 * the menu lives in the root layout — so anything imported here is bundled as
 * JavaScript for every page on the site. Importing the full projects and
 * articles datasets (5 MB of content between them) meant shipping all of it to
 * every visitor to render three cards. The server picks out these few records
 * and the rest stays on the server.
 */
export interface MegaMenuData {
  featured: {
    id: number;
    slug: string;
    title: string;
    thumbnail: string;
    industry: string;
    platform: string;
    featuredOrder: number;
    hasCritical: boolean;
  }[];
  latestPosts: {
    slug: string;
    title: string;
    category: string;
    heroImage: string;
    publishedAt: string;
    readingTime: number;
    articleType: string;
  }[];
}

interface MegaMenuProps {
  open: string | null;
  data: MegaMenuData;
  onEnterPanel: () => void;
  onLeavePanel: () => void;
  onNavigate: () => void;
}

const EXPERTISE_ROWS = [
  {
    icon: Store,
    label: "Storefront",
    desc: "Everything the shopper sees and touches.",
    samples: "Product pages · Collections · Search",
  },
  {
    icon: ShoppingBag,
    label: "Commerce",
    desc: "Where money changes hands.",
    samples: "Checkout · Discounts · Shipping",
  },
  {
    icon: Sparkles,
    label: "Experience",
    desc: "How it feels on every device.",
    samples: "Mobile · Accessibility · Performance",
  },
  {
    icon: Wrench,
    label: "Technical",
    desc: "Under the hood, across the matrix.",
    samples: "Cross-browser · Regression · Apps",
  },
];

const PROCESS_STEPS = [
  { num: "01", label: "Understand", headline: "Know the store before touching it.", icon: Eye },
  { num: "02", label: "Map", headline: "Build the test surface.", icon: Map },
  { num: "03", label: "Explore", headline: "Walk through it like a real user.", icon: Compass },
  { num: "04", label: "Break", headline: "Systematically push every boundary.", icon: Hammer },
  { num: "05", label: "Reproduce", headline: "Document exactly how it breaks.", icon: Bug },
  { num: "06", label: "Resolve", headline: "Work with the team to fix it right.", icon: Wrench },
  { num: "07", label: "Verify", headline: "Confirm the fix. Then re-test everything.", icon: ShieldCheck },
];

const ABOUT_STATS = [
  { value: "100+", label: "Stores Tested" },
  { value: "20", label: "Shopify Plus Projects" },
  { value: "12+", label: "Industries Covered" },
  { value: "100%", label: "Verified Resolutions" },
];

/** Service landing pages — listed in the order they are grouped on the site. */
const SERVICE_ROWS = [
  { icon: ShoppingBag, label: "Ecommerce QA Testing", href: "/ecommerce-qa-testing", desc: "The full purchase journey, across platforms." },
  { icon: Store, label: "Shopify QA Testing", href: "/shopify-qa-testing", desc: "Storefront, checkout, theme and apps." },
  { icon: ShieldCheck, label: "Shopify Plus QA", href: "/shopify-plus-qa", desc: "Custom checkout, ERP and multi-market." },
  { icon: CreditCard, label: "Checkout Testing", href: "/shopify-checkout-testing", desc: "Cart, payments, discounts, errors." },
  { icon: Smartphone, label: "Mobile Testing", href: "/shopify-mobile-testing", desc: "Real devices, touch and mobile checkout." },
  { icon: Accessibility, label: "Accessibility Testing", href: "/shopify-accessibility-testing", desc: "Keyboard, screen reader and WCAG." },
  { icon: MonitorSmartphone, label: "Cross-Browser Testing", href: "/shopify-cross-browser-testing", desc: "Safari, Chrome, Firefox, Edge." },
  { icon: Gauge, label: "Performance Testing", href: "/shopify-performance-testing", desc: "Core Web Vitals and page weight." },
  { icon: RotateCcw, label: "Regression Testing", href: "/shopify-regression-testing", desc: "Protect journeys after every release." },
  { icon: ClipboardCheck, label: "Shopify QA Audit", href: "/shopify-qa-audit", desc: "One structured pass, one report." },
];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function Intro({
  eyebrow,
  title,
  desc,
  cta,
  href,
  onNavigate,
}: {
  eyebrow: string;
  title: string;
  desc: string;
  cta: string;
  href: string;
  onNavigate: () => void;
}) {
  return (
    <div className={styles.megaIntro}>
      <p className={styles.megaEyebrow}>{eyebrow}</p>
      <p className={styles.megaTitle}>{title}</p>
      <p className={styles.megaDesc}>{desc}</p>
      <Link
        href={href}
        onClick={onNavigate}
        className={styles.megaCta}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.375rem",
          fontFamily: "var(--font-mono)",
          fontSize: "0.6875rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          fontWeight: 700,
          color: "var(--text-primary)",
        }}
      >
        {cta}
        <ArrowRight size={13} strokeWidth={2.5} aria-hidden="true" />
      </Link>
    </div>
  );
}

export function MegaMenu({ open, data, onEnterPanel, onLeavePanel, onNavigate }: MegaMenuProps) {
  if (!open) return null;

  const { featured, latestPosts } = data;

  return (
    <div
      role="region"
      aria-label={`${open} submenu`}
      onMouseEnter={onEnterPanel}
      onMouseLeave={onLeavePanel}
      className={`${styles.megaPanel} hidden md:block`}
    >
      <div className={styles.megaAccentBar} aria-hidden="true" />
      <div className={`container ${styles.megaInner}`}>
        {open === "work" && (
          <>
            <Intro
              eyebrow="Case Studies"
              title="Stores I've broken, so customers never have to."
              desc="Real Shopify audits with documented issues, root causes, and verified fixes."
              cta="Browse all projects"
              href="/work"
              onNavigate={onNavigate}
            />
            <div className={styles.megaCards3}>
              {featured.map((p, i) => {
                const hasCritical = p.hasCritical;
                return (
                  <Link
                    key={p.id}
                    href={`/work/${p.slug}`}
                    onClick={onNavigate}
                    className={`${styles.megaCard} ${styles.megaRise}`}
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.thumbnail}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover", objectPosition: "top", display: "block", borderRadius: "8px", border: "1px solid var(--border)", marginBottom: "0.75rem" }}
                    />
                    <span className={styles.megaCardTop}>
                      <span className={styles.megaNum}>
                        {String(p.featuredOrder + 1).padStart(2, "0")}
                      </span>
                      {hasCritical && (
                        <span className={styles.megaFlag}>
                          <span className={styles.megaDot} aria-hidden="true" />
                          Critical find
                        </span>
                      )}
                    </span>
                    <span className={styles.megaCardTitle} style={{ marginBottom: "0.625rem" }}>{p.title}</span>
                    <span className={styles.megaMeta}>
                      {p.industry} · {p.platform}
                    </span>
                    <span className={styles.megaCardFoot}>
                      <span className={styles.megaMeta}>View case study</span>
                      <ArrowUpRight size={14} className={styles.megaArrow} aria-hidden="true" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </>
        )}

        {open === "services" && (
          <>
            <Intro
              eyebrow="Services"
              title="Testing that follows the money path."
              desc="Ten focused QA services — from a single checkout pass to enterprise Plus builds."
              cta="Compare all services"
              href="/ecommerce-qa-testing"
              onNavigate={onNavigate}
            />
            <div className={styles.megaRows2}>
              {SERVICE_ROWS.map((row, i) => {
                const Icon = row.icon;
                return (
                  <Link
                    key={row.href}
                    href={row.href}
                    onClick={onNavigate}
                    className={`${styles.megaRow} ${styles.megaRise}`}
                    style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "0.875rem", animationDelay: `${i * 40}ms` }}
                  >
                    <span className={styles.megaRowIcon} aria-hidden="true" style={{ width: "32px", height: "32px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "var(--radius-sm)", backgroundColor: "var(--accent-muted)", border: "1px solid var(--accent)", color: "var(--text-primary)", alignSelf: "flex-start", marginTop: "0.125rem" }}>
                      <Icon size={16} strokeWidth={2} />
                    </span>
                    <span className={styles.megaRowBody} style={{ display: "flex", flexDirection: "column", gap: "0.25rem", minWidth: 0, flex: "0 1 auto" }}>
                      <span className={styles.megaRowHead}>
                        <span className={styles.megaCardTitle}>{row.label}</span>
                      </span>
                      <span className={styles.megaDescSm}>{row.desc}</span>
                    </span>
                    <span aria-hidden="true" className={styles.megaArrow} style={{ alignSelf: "center", marginLeft: "0.25rem", flexShrink: 0, position: "static", opacity: 1, transform: "none" }}>
                      <ArrowUpRight size={13} strokeWidth={2} />
                    </span>
                  </Link>
                );
              })}
            </div>
          </>
        )}

        {open === "expertise" && (
          <>
            <Intro
              eyebrow="Coverage"
              title="Every layer of your store, tested like a user."
              desc="Four focus areas that stack into one complete audit."
              cta="Explore expertise"
              href="/#expertise"
              onNavigate={onNavigate}
            />
            <div className={styles.megaRows2}>
              {EXPERTISE_ROWS.map((row, i) => {
                const Icon = row.icon;
                return (
                  <Link
                    key={row.label}
                    href="/#expertise"
                    onClick={onNavigate}
                    className={`${styles.megaRow} ${styles.megaRise}`}
                    style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "0.875rem", animationDelay: `${i * 60}ms` }}
                  >
                    <span className={styles.megaRowIcon} aria-hidden="true" style={{ width: "32px", height: "32px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "var(--radius-sm)", backgroundColor: "var(--accent-muted)", border: "1px solid var(--accent)", color: "var(--text-primary)", alignSelf: "flex-start", marginTop: "0.125rem" }}>
                      <Icon size={16} strokeWidth={2} />
                    </span>
                    <span className={styles.megaRowBody} style={{ display: "flex", flexDirection: "column", gap: "0.25rem", minWidth: 0, flex: "0 1 auto" }}>
                      <span className={styles.megaRowHead}>
                        <span className={styles.megaCardTitle}>{row.label}</span>
                      </span>
                      <span className={styles.megaDescSm}>{row.desc}</span>
                      <span className={styles.megaMeta}>{row.samples}</span>
                    </span>
                    <span aria-hidden="true" className={styles.megaArrow} style={{ alignSelf: "center", marginLeft: "0.25rem", flexShrink: 0, position: "static", opacity: 1, transform: "none" }}>
                      <ArrowUpRight size={13} strokeWidth={2} />
                    </span>
                  </Link>
                );
              })}
            </div>
          </>
        )}

        {open === "about" && (
          <>
            <Intro
              eyebrow="The Human"
              title="A specialist, not a checklist."
              desc="Shopify QA is all I do — manual, methodical, and conversion-obsessed."
              cta="More about me"
              href="/about"
              onNavigate={onNavigate}
            />
            <div className={styles.megaStats}>
              {ABOUT_STATS.map((s, i) => (
                <div
                  key={s.label}
                  className={`${styles.megaStat} ${styles.megaRise}`}
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <span className={styles.megaStatValue}>{s.value}</span>
                  <span className={styles.megaMeta}>{s.label}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {open === "process" && (
          <>
            <Intro
              eyebrow="Method"
              title="Seven steps. Zero guesswork."
              desc="The same battle-tested sequence behind every audit."
              cta="See the process"
              href="/#process"
              onNavigate={onNavigate}
            />
            <div className={styles.megaSteps}>
              {PROCESS_STEPS.map((step, i) => {
                const Icon = step.icon;
                return (
                  <Link
                    key={step.num}
                    href="/#process"
                    onClick={onNavigate}
                    className={`${styles.megaStep} ${styles.megaRise}`}
                    style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "1rem", padding: "0.625rem 0.875rem", animationDelay: `${i * 45}ms` }}
                  >
                    <span className={styles.megaStepIcon} aria-hidden="true" style={{ width: "28px", height: "28px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "var(--radius-sm)", backgroundColor: "var(--accent-muted)", border: "1px solid var(--accent)", color: "var(--text-primary)" }}>
                      <Icon size={14} strokeWidth={2} />
                    </span>
                    <span className={styles.megaStepBody} style={{ display: "flex", flexDirection: "column", gap: "0.25rem", minWidth: 0, flex: 1 }}>
                      <span className={styles.megaStepHead}>
                        <span className={styles.megaNum}>{step.num}</span>
                        <span className={styles.megaCardTitle}>{step.label}</span>
                      </span>
                      <span className={styles.megaDescSm}>{step.headline}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </>
        )}

        {open === "blogs" && (
          <>
            <Intro
              eyebrow="Insights"
              title="Notes from the breaking lab."
              desc="Field guides, checklists, and honest takes on QA in 2026."
              cta="All articles"
              href="/blogs"
              onNavigate={onNavigate}
            />
            <div className={styles.megaCards3}>
              {latestPosts.map((post, i) => (
                <Link
                  key={post.slug}
                  href={`/blogs/${post.slug}`}
                  onClick={onNavigate}
                  className={`${styles.megaCard} ${styles.megaRise}`}
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  {post.heroImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={post.heroImage} alt="" loading="lazy" decoding="async" style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover", objectPosition: "top", display: "block", borderRadius: "8px", border: "1px solid var(--border)", marginBottom: "0.75rem" }} />
                  ) : (
                    <span aria-hidden="true" style={{ width: "100%", aspectRatio: "16 / 9", display: "block", borderRadius: "8px", border: "1px solid var(--border)", backgroundColor: "var(--accent-muted)", marginBottom: "0.75rem" }} />
                  )}
                  <span className={styles.megaCardTop}>
                    <span className={styles.megaMeta}>{post.category}</span>
                    {post.articleType === "case-study" && (
                      <span className={styles.megaFlag}>
                        <TrendingUp size={11} strokeWidth={2.5} aria-hidden="true" />
                        From the field
                      </span>
                    )}
                  </span>
                  <span className={`${styles.megaCardTitle} ${styles.megaClamp}`}>{post.title}</span>
                  <span className={styles.megaCardFoot}>
                    <span className={styles.megaMeta}>
                      {formatDate(post.publishedAt)} · {post.readingTime} min read
                    </span>
                    <ArrowUpRight size={14} className={styles.megaArrow} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
