# Keyword map — ABDULREHMAN blog

**Purpose.** The single record of the search terms each published article targets.
Update it whenever an article is added or re-targeted, so the next piece of content
starts from the map instead of from memory.

- **Site:** `https://abdulrehman-qa.vercel.app`
- **Last updated:** 2026-11-12 (added 9511 regression testing, 9512 e-commerce accessibility)
- **Published set:** 12 articles, one category (`Technology`), hub `/blogs/category/technology`
- **How to read the table:** *Primary* is the one phrase the title, H1, first 100 words,
  meta title and meta description must all support. *Secondary* terms are worked into
  H2/H3s and body copy. *Long-tail* terms are the questions the FAQ answers.

> **A note on volumes.** This map records intent and difficulty by inspection, not
> fabricated search volumes. Before committing to a new target, confirm volume and
> difficulty in Google Keyword Planner, Ahrefs or Semrush for your own market. Where a
> number would be invented, none is written.

---

## 1. The published set (live)

| # | Article | URL slug | Primary keyword | Secondary keywords | Long-tail / FAQ targets |
|---|---|---|---|---|---|
| 9501 | NVIDIA's AI vision in 2026 | `nvidia-ai-vision-2026-announcements` | NVIDIA AI announcements 2026 | NVIDIA Rubin, Blackwell, Jensen Huang CES 2026, NVIDIA roadmap 2026–2028 | "What did NVIDIA announce in 2026?", "Is Rubin in production?" |
| 9502 | Testing Blackwell and Rubin | `blackwell-rubin-gpu-performance-reliability-testing` | GPU performance and reliability testing | Blackwell burn-in testing, Rubin reliability, AI accelerator validation, thermal soak | "How are AI GPUs tested?", "What is burn-in testing for GPUs?" |
| 9503 | The 2026 AI infrastructure boom | `2026-ai-infrastructure-investment-data-centre-reliability` | AI infrastructure investment 2026 | hyperscaler capex 2026, data centre reliability, rack-scale acceptance testing | "How much are hyperscalers spending in 2026?", "What is utilisation risk?" |
| 9504 | New Outlook for Windows | `new-outlook-windows-transition-business-guide` | New Outlook for Windows transition | Outlook migration stages, opt-out vs cutover, classic Outlook support | "When does classic Outlook stop working?", "Can you switch back?" |
| 9505 | Classic vs new Outlook | `classic-vs-new-outlook-compatibility-regression-testing` | classic vs new Outlook differences | Outlook compatibility testing, Outlook regression testing, new Outlook missing features | "What is missing from new Outlook?", "How do you test an Outlook upgrade?" |
| 9506 | Copilot in Outlook | `microsoft-365-copilot-outlook-trust-testing` | Microsoft 365 Copilot in Outlook | Copilot draft in canvas, Copilot trust testing, AI email drafting risks | "Can Copilot draft emails in Outlook?", "How do you validate AI drafts?" |
| 9507 | Enterprise email security 2026 | `enterprise-email-security-2026-cisa-aa25-239a-continuous-qa` | enterprise email security 2026 | CISA AA25-239A, router compromise, telecom backbone security, continuous security QA | "What is CISA AA25-239A?", "What did the advisory recommend?" |
| 9508 | Passkeys and FIDO2 | `passkeys-phishing-resistant-authentication-validation` | passkey validation FIDO2 | phishing-resistant authentication, WebAuthn testing, NIST SP 800-63-4, AAL2 | "Are passkeys phishing-resistant?", "How do you test passkey login?" |
| 9509 | Outlook migration checklist | `microsoft-outlook-migration-checklist` | Outlook migration checklist | Outlook migration plan, mailbox migration QA, hybrid Exchange migration | "What should be on an Outlook migration checklist?" |
| 9510 | AI adoption velocity | `ai-adoption-velocity-qa-gate` | AI adoption quality assurance | AI QA gate, AI feature testing, model regression, human review | "How do you QA an AI feature?", "What is an AI gate?" |
| **9511** | **Regression testing explained** | `regression-testing-explained` | **regression testing** | regression testing vs retesting, test impact analysis, risk-based regression testing, regression test suite, flaky tests, test pyramid | "What is regression testing?", "Difference between regression and retesting?", "What to re-run after a change?", "How often should regression tests run?" |
| **9512** | **E-commerce accessibility testing** | `ecommerce-accessibility-testing-wcag-22-guide` | **e-commerce accessibility testing** | WCAG 2.2 AA, Shopify accessibility testing, keyboard navigation testing, screen reader testing, contrast ratio 4.5:1, European Accessibility Act, ADA web accessibility | "How do you test an online store for accessibility?", "Is an automated scan enough?", "Does the EAA apply outside the EU?", "How do you test a Shopify checkout?" |

---

## 2. Why these two were chosen (9511, 9512)

**9511 — regression testing.**

- **Intent:** high. Most searchers want a definition, a comparison with retesting, and
  something to act on. That maps cleanly onto guide content.
- **Competition:** high — every testing vendor publishes on it. The differentiator is
  specificity: a decision table for *what to re-run*, so the page earns links from
  practitioners rather than from people skimming definitions.
- **Fit:** the whole site is QA. This is the first article that teaches the core QA
  discipline rather than commenting on vendor news, and it anchors the cluster.
- **Cluster role:** hub article. It should be the page that the Outlook, Copilot and AI
  articles link to when they mention "regression" or "blast radius".

**9512 — e-commerce accessibility testing.**

- **Intent:** mixed commercial and informational. Store owners search it before they
  buy an audit, so it is the closest thing the Technology cluster has to a money page.
- **Competition:** medium-high, but dominated by tool vendors and generic checklists.
  A storefront-specific piece with the four-pass method, real contrast numbers and a
  release checklist is a defensible angle.
- **Fit:** pairs directly with the `Shopify accessibility testing` service page and
  gives that page an informational support article — the classic hub-and-spoke shape.
- **Timing:** the European Accessibility Act has applied since 28 June 2025 and the
  DOJ rule deadlines moved to 2027/2028, so there is a live, dated reason to search.

---

## 3. Cluster map — how the internal links are meant to flow

```
                         /blogs/category/technology  (hub)
                                     │
        ┌───────────────┬────────────┴────────────┬──────────────────┐
     NVIDIA 9501–9503                     Outlook 9504–9506      Security/AI 9507–9510
        │                                      │                        │
        └──────────────┬───────────────────────┴────────────────────────┘
                       ▼
             9511 regression testing  ←── linked by 9505, 9510, 9511
                       │
                       ▼
             9512 accessibility testing ──→ /shopify-accessibility-testing
                       │                      /shopify-checkout-testing
                       └──────────────────────→ /ecommerce-qa-testing
```

Rules that keep the cluster healthy:

1. Every new post links to **at least two** published siblings and **one** hub.
2. Commercial service pages are linked **from** articles, never from the homepage only.
3. No article links to an unpublished slug — the published set is the only source of
   truth (`publishedBlogArticles()` in `src/data/legacy-articles.ts`).
4. New posts go into `src/data/qa-guides-articles.ts` (guides) or
   `src/data/tech-outlook-articles.ts` (news analysis); the sitemap, feed, hub and
   related-articles grid pick them up automatically.

---

## 4. Backlog — next targets, in priority order

| Priority | Topic | Primary keyword | Why it is next |
|---|---|---|---|
| 1 | Core Web Vitals for storefronts | Core Web Vitals e-commerce | Commercial intent, links to `/shopify-performance-testing` |
| 2 | Flaky tests and CI reliability | flaky tests CI | Deep long-tail, strong practitioner link profile |
| 3 | AI-generated code and QA | testing AI-generated code | Extends 9510; high novelty, low competition |
| 4 | Test data management | test data management | Evergreen, feeds 9511 |
| 5 | Mobile checkout testing | mobile checkout testing | Direct money-path intent |
| 6 | Accessibility statements | accessibility statement example | Follow-on from 9512, high legal intent |
| 7 | API contract testing | contract testing | Technical depth, good for backlinks |
| 8 | Post-incident QA reviews | post-incident review QA | Ties the security and QA threads together |

---

## 5. Maintenance

- Add a row to §1 **before** publishing, not after.
- Re-check the primary keyword against the live title and H1 — they must contain it.
- Keep meta titles ≈50–60 characters and meta descriptions ≈140–160.
- Re-read §4 quarterly and delete anything that no longer fits the site's direction.
