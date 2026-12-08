import type { BlogArticle } from "@/data/articles";

/**
 * Practical QA guides (added 2026-11-12): two informational, evergreen
 * articles that extend the Technology cluster from "what changed" into
 * "how to verify it" — regression testing and storefront accessibility.
 *
 *   9511  Regression testing explained: what to re-run after every change
 *   9512  E-commerce accessibility testing: a WCAG 2.2 guide
 *
 * Every statistic is attributed to its primary source (ISTQB, Microsoft
 * Learn, WebAIM, W3C, ETSI, the European Commission, ADA.gov) and the
 * citation list is rendered beneath each article. Nothing here claims
 * personal testing of platforms we did not test.
 */
export const qaGuidesArticles: BlogArticle[] = [
  {
    "id": 9511,
    "title": "Regression Testing Explained: What to Re-Run After Every Change",
    "slug": "regression-testing-explained",
    "excerpt": "A plain-English guide to regression testing: how it differs from retesting, how to decide what to re-run after a change, how to design a suite that stays fast, and the habits that stop it drifting.",
    "articleType": "guide",
    "category": "Technology",
    "tags": [
      "regression testing",
      "test impact analysis",
      "risk-based testing",
      "software testing",
      "QA",
      "test suite"
    ],
    "projectSlug": "",
    "projectTitle": "",
    "primaryKeyword": "regression testing",
    "searchIntent": "informational — what regression testing is, how it differs from retesting, and what to re-run after a change",
    "metaTitle": "Regression Testing Explained: Types, Process & Checklist",
    "titleAbsolute": true,
    "metaDescription": "Learn what regression testing is, how it differs from retesting, how to choose what to re-run after a change, and how to keep a test suite fast and trustworthy.",
    "heroImage": "",
    "heroAlt": "",
    "author": "ABDULREHMAN",
    "authorRole": "Founder & QA Lead",
    "publishedAt": "2026-11-11T09:00:00Z",
    "readingTime": 8,
    "featured": false,
    "body": [
      {
        "type": "p",
        "text": "Every team meets regression testing the same way. A small, confident fix ships on a Tuesday, and by Thursday a feature nobody touched is broken. The fix itself was correct; the damage came from something shared underneath it — a helper function, a pricing rule, a button component used on twelve screens. Regression testing exists to catch that second failure: the one caused by the change rather than inside it."
      },
      {
        "type": "callout",
        "title": "The short answer",
        "text": "Regression testing means re-running tests that already passed, after a change, to confirm the change did not break behaviour that used to work. The ISTQB glossary defines it as a type of change-related testing that detects whether defects have been introduced or uncovered in unchanged areas of the software ([ISTQB](https://glossary.istqb.org/en_US/term/regression-testing))."
      },
      {
        "type": "h2",
        "text": "Regression testing in plain English"
      },
      {
        "type": "p",
        "text": "Most testing asks a forward-looking question: does this feature do what the requirement says? Regression testing asks a backward-looking one: does everything that worked yesterday still work today? Both matter, and they are not interchangeable. A team can pass every acceptance test for a new checkout field and still break the coupon code that has been quietly working for two years."
      },
      {
        "type": "p",
        "text": "In practice, a regression test asks three questions:"
      },
      {
        "type": "list",
        "items": [
          "Did the change alter behaviour outside the area it was meant to touch?",
          "Do the shared pieces it depends on — pricing, tax, inventory, session, permissions — still behave the same way?",
          "Does the full journey still complete for the configurations real customers use: mobile, guest, returning, discount, and payment method?"
        ]
      },
      {
        "type": "p",
        "text": "One clarification saves a lot of confusion: regression testing is not a phase, and it is not a substitute for testing a new feature. It is a lens you apply after any change, at every level — unit, integration, API and end-to-end. Teams that treat it as a single stage near release usually discover the regression in production instead."
      },
      {
        "type": "h2",
        "text": "Regression testing vs retesting: two different questions"
      },
      {
        "type": "p",
        "text": "These two are mixed up constantly, and the confusion causes real arguments about scope. Retesting — which the ISTQB calls confirmation testing — asks whether a specific reported defect is actually fixed. Regression testing asks whether that fix, or any other change, broke something else. Retesting looks at the defect; regression testing looks at everything around it."
      },
      {
        "type": "table",
        "headers": [
          "",
          "Retesting (confirmation)",
          "Regression"
        ],
        "rows": [
          [
            "Question",
            "Is this specific defect fixed?",
            "Did the change break anything that already worked?"
          ],
          [
            "Tests used",
            "The steps that reproduced the failure",
            "A stable suite of tests that previously passed"
          ],
          [
            "Scope",
            "One defect, one path",
            "Every area the change could plausibly affect"
          ],
          [
            "Order",
            "First — the fix must be confirmed",
            "After the fix is confirmed, and on every later change"
          ],
          [
            "Owner",
            "Ideally whoever found the defect",
            "The whole delivery team, usually automated in CI"
          ]
        ],
        "caption": "Table 1 — retesting confirms the fix; regression testing protects the rest of the product."
      },
      {
        "type": "p",
        "text": "The order matters because the results are not equally meaningful. If the original defect is still failing, a green regression run tells you almost nothing. Confirm the fix first, then use the regression pass to make sure the repair did not arrive with collateral damage."
      },
      {
        "type": "h2",
        "text": "When you need regression testing"
      },
      {
        "type": "p",
        "text": "Any change can ripple. What varies is how far. The table below is a practical way to think about triggers: it keeps teams from running a two-hour suite for a copy change and from skipping the suite after a “small” dependency bump."
      },
      {
        "type": "table",
        "headers": [
          "Change",
          "Typical blast radius",
          "Re-run first"
        ],
        "rows": [
          [
            "Bug fix in checkout or payments",
            "Cart totals, tax, discounts, order confirmation",
            "The full money path, on mobile and desktop"
          ],
          [
            "Promotion, price or tax rule",
            "Product pages, cart, checkout, invoices, emails",
            "Pricing and discount cases, including edge values"
          ],
          [
            "Theme, CSS or component change",
            "Layout, focus states, tap targets, every page using it",
            "Visual and keyboard checks on the changed templates"
          ],
          [
            "Dependency or platform upgrade",
            "Everything that library touches, often invisible",
            "Smoke suite first, then the full regression suite"
          ],
          [
            "Configuration or infrastructure change",
            "Sessions, caching, redirects, third-party scripts",
            "Login, add to cart, checkout, analytics events"
          ],
          [
            "Content and CMS edits",
            "Navigation, links, forms, structured data",
            "Link integrity, forms, and one end-to-end purchase"
          ]
        ],
        "caption": "Table 2 — match the size of the re-run to the size of the blast radius."
      },
      {
        "type": "p",
        "text": "Notice the pattern: the change itself is a poor guide to the risk. A one-line change to a shared function can reach further than a new page nobody links to. Engineers know this intuitively and still under-test on Fridays, which is why trigger tables belong in the pipeline rather than in someone's memory."
      },
      {
        "type": "h2",
        "text": "How to decide what to re-run"
      },
      {
        "type": "p",
        "text": "There are three honest strategies. The right choice depends on how large the suite is, how traceable the code is, and how much time the release has."
      },
      {
        "type": "h3",
        "text": "Option 1: retest everything"
      },
      {
        "type": "p",
        "text": "Run the whole suite on every change. It is the safest option and the easiest to defend, and it is perfectly reasonable while the suite is small — a few minutes of tests on a young product. It stops being reasonable when a run takes longer than the interval between deploys, because then the suite is no longer protecting the release; it is delaying it."
      },
      {
        "type": "h3",
        "text": "Option 2: risk-based selection"
      },
      {
        "type": "p",
        "text": "Rank areas by two factors: how likely the change is to break them, and how expensive that break would be. Then test in that order. The grid below is a compact version of the method; the point is to make the ranking explicit rather than intuitive."
      },
      {
        "type": "table",
        "headers": [
          "",
          "Low likelihood",
          "Medium likelihood",
          "High likelihood"
        ],
        "rows": [
          [
            "High cost of failure",
            "Run before release",
            "Run on every merge",
            "Run on every merge"
          ],
          [
            "Medium cost",
            "Run before release",
            "Run before release",
            "Run on every merge"
          ],
          [
            "Low cost",
            "Run on a schedule",
            "Run before release",
            "Run on a schedule"
          ]
        ],
        "caption": "Table 3 — a starting grid for risk-based selection. Adjust the wording to your release rhythm, then keep it current.",
        "note": "Cost means business cost: revenue, legal exposure, support load and trust — not story points."
      },
      {
        "type": "p",
        "text": "Risk-based selection is only as good as the risk picture behind it, and that picture goes stale quietly. A payment provider change, a new market, a seasonal peak or a major theme release all move rows in the grid. Review it at least once a quarter, and after any incident."
      },
      {
        "type": "h3",
        "text": "Option 3: change-based selection (test impact analysis)"
      },
      {
        "type": "p",
        "text": "If you can trace which tests exercise which code, you can run only the tests affected by a given commit — the approach Microsoft ships as Test Impact Analysis in Azure Pipelines, where the pipeline “automatically selects only the subset of tests required to validate the code being committed” and falls back to the full suite when it cannot reason about a change ([Microsoft Learn](https://learn.microsoft.com/en-us/azure/devops/pipelines/test/test-impact-analysis)). Modern JavaScript projects do something similar with coverage maps: mark each test with the files it touches, then select by diff."
      },
      {
        "type": "p",
        "text": "Two cautions. First, selection that relies on coverage can miss dynamic behaviour — reflection, generated code, configuration and content changes often sit outside the map. Tools handle this with a safe fallback; teams should insist on it. Second, a selected run is not a replacement for a scheduled full run. The pragmatic pattern is: impacted tests on every commit, the full suite nightly, and the complete matrix before a major release."
      },
      {
        "type": "p",
        "text": "Whichever strategy you use, write the scope down. A short impact note per release — what changed, what was selected, what was deliberately excluded — turns a judgement call into a reviewable decision and gives you something to learn from when a defect still escapes."
      },
      {
        "type": "h2",
        "text": "Designing a suite that stays fast and honest"
      },
      {
        "type": "p",
        "text": "Good regression suites are shaped like a pyramid, not a wall. A large base of fast unit tests, a smaller layer of integration and API tests, and a thin top of end-to-end journeys through the browser. The exact proportions matter less than the direction: when a check can be made at a lower level, make it there."
      },
      {
        "type": "html",
        "html": "<figure class=\"qa-fig\"><div class=\"qa-fig-scroll\"><svg class=\"qa-svg\" viewBox=\"0 0 900 380\" role=\"img\" aria-labelledby=\"fig-reg-loop-t fig-reg-loop-d\">\n<title id=\"fig-reg-loop-t\">The regression loop</title>\n<desc id=\"fig-reg-loop-d\">A four-step cycle: a change lands, the scope is selected by risk and traceability, the affected suite runs in CI, and results are recorded and the suite pruned before the next change.</desc>\n<defs><marker id=\"fig-reg-arrow\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"currentColor\"/></marker></defs>\n<rect class=\"box\" x=\"40\" y=\"36\" width=\"330\" height=\"104\" rx=\"14\"/>\n<circle class=\"badge\" cx=\"74\" cy=\"70\" r=\"17\"/><text class=\"badgeText\" x=\"74\" y=\"76\" text-anchor=\"middle\" font-size=\"16\">1</text>\n<text class=\"k\" x=\"104\" y=\"62\" font-size=\"19\">A change lands</text>\n<text class=\"d\" x=\"104\" y=\"88\" font-size=\"14.5\">Code, config, content, theme</text>\n<text class=\"d\" x=\"104\" y=\"110\" font-size=\"14.5\">or a dependency upgrade.</text>\n<rect class=\"box\" x=\"530\" y=\"36\" width=\"330\" height=\"104\" rx=\"14\"/>\n<circle class=\"badge\" cx=\"564\" cy=\"70\" r=\"17\"/><text class=\"badgeText\" x=\"564\" y=\"76\" text-anchor=\"middle\" font-size=\"16\">2</text>\n<text class=\"k\" x=\"594\" y=\"62\" font-size=\"19\">Select the scope</text>\n<text class=\"d\" x=\"594\" y=\"88\" font-size=\"14.5\">Trace the blast radius, rank</text>\n<text class=\"d\" x=\"594\" y=\"110\" font-size=\"14.5\">it by business cost.</text>\n<rect class=\"box\" x=\"530\" y=\"226\" width=\"330\" height=\"104\" rx=\"14\"/>\n<circle class=\"badge\" cx=\"564\" cy=\"260\" r=\"17\"/><text class=\"badgeText\" x=\"564\" y=\"266\" text-anchor=\"middle\" font-size=\"16\">3</text>\n<text class=\"k\" x=\"594\" y=\"252\" font-size=\"19\">Run the suite</text>\n<text class=\"d\" x=\"594\" y=\"278\" font-size=\"14.5\">Impacted tests on every commit;</text>\n<text class=\"d\" x=\"594\" y=\"300\" font-size=\"14.5\">the full set nightly.</text>\n<rect class=\"box\" x=\"40\" y=\"226\" width=\"330\" height=\"104\" rx=\"14\"/>\n<circle class=\"badge\" cx=\"74\" cy=\"260\" r=\"17\"/><text class=\"badgeText\" x=\"74\" y=\"266\" text-anchor=\"middle\" font-size=\"16\">4</text>\n<text class=\"k\" x=\"104\" y=\"252\" font-size=\"19\">Record and prune</text>\n<text class=\"d\" x=\"104\" y=\"278\" font-size=\"14.5\">Note what was skipped, retire</text>\n<text class=\"d\" x=\"104\" y=\"300\" font-size=\"14.5\">dead tests, add the escape.</text>\n<path class=\"line\" d=\"M370 88 L516 88\" marker-end=\"url(#fig-reg-arrow)\"/>\n<path class=\"line\" d=\"M695 140 L695 212\" marker-end=\"url(#fig-reg-arrow)\"/>\n<path class=\"line\" d=\"M530 278 L384 278\" marker-end=\"url(#fig-reg-arrow)\"/>\n<path class=\"line\" d=\"M205 226 L205 154\" marker-end=\"url(#fig-reg-arrow)\"/>\n<text class=\"m\" x=\"450\" y=\"176\" text-anchor=\"middle\">THE REGRESSION LOOP</text>\n<text class=\"m\" x=\"450\" y=\"200\" text-anchor=\"middle\">newest change first</text>\n</svg></div><figcaption>Figure 1 — the regression loop: select the scope, run it, record what was skipped, prune before the next change.</figcaption></figure>"
      },
      {
        "type": "p",
        "text": "The workflow is deliberately boring. A change lands; the team selects a scope; the suite runs in CI; results are recorded and the suite is pruned. What separates reliable teams is the fourth step, which most teams skip. A suite that only grows becomes slower every month and eventually gets bypassed — which is worse than having no suite, because it creates the appearance of coverage without the protection."
      },
      {
        "type": "html",
        "html": "<figure class=\"qa-fig\"><div class=\"qa-fig-scroll\"><svg class=\"qa-svg\" viewBox=\"0 0 900 400\" role=\"img\" aria-labelledby=\"fig-pyr-t fig-pyr-d\">\n<title id=\"fig-pyr-t\">The test pyramid for a storefront</title>\n<desc id=\"fig-pyr-d\">Three layers: a wide base of fast unit checks, a middle layer of integration and API tests, and a narrow top of end-to-end browser journeys through the money path.</desc>\n<path class=\"box\" d=\"M300 40 L348 140 L252 140 Z\"/>\n<path class=\"box\" d=\"M252 140 L348 140 L400 230 L200 230 Z\"/>\n<path class=\"box\" d=\"M200 230 L400 230 L470 330 L130 330 Z\"/>\n<text class=\"badgeText\" x=\"300\" y=\"118\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"700\">E2E</text>\n<text class=\"badgeText\" x=\"300\" y=\"196\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">Integration &amp; API</text>\n<text class=\"badgeText\" x=\"300\" y=\"292\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">Unit</text>\n<path class=\"line\" d=\"M470 300 L520 300\"/><path class=\"line\" d=\"M400 200 L520 200\"/><path class=\"line\" d=\"M348 100 L520 100\"/>\n<text class=\"k\" x=\"536\" y=\"88\" font-size=\"17\">End-to-end — a handful</text>\n<text class=\"d\" x=\"536\" y=\"112\" font-size=\"14.5\">Real browser, real payments. Slow and</text>\n<text class=\"d\" x=\"536\" y=\"132\" font-size=\"14.5\">expensive: keep it to the money path.</text>\n<text class=\"k\" x=\"536\" y=\"188\" font-size=\"17\">Integration &amp; API — a layer</text>\n<text class=\"d\" x=\"536\" y=\"212\" font-size=\"14.5\">Contracts, pricing, inventory, auth:</text>\n<text class=\"d\" x=\"536\" y=\"232\" font-size=\"14.5\">where systems meet and regress.</text>\n<text class=\"k\" x=\"536\" y=\"288\" font-size=\"17\">Unit — the wide base</text>\n<text class=\"d\" x=\"536\" y=\"312\" font-size=\"14.5\">Fast, cheap, thousands of checks.</text>\n<text class=\"d\" x=\"536\" y=\"332\" font-size=\"14.5\">Most regressions should die here.</text>\n<text class=\"m\" x=\"300\" y=\"362\" text-anchor=\"middle\">BREADTH OF COVERAGE</text>\n<text class=\"m\" x=\"300\" y=\"382\" text-anchor=\"middle\">SPEED AND FEEDBACK TIME</text>\n</svg></div><figcaption>Figure 2 — keep most checks low and fast; save browser journeys for the paths that carry revenue.</figcaption></figure>"
      },
      {
        "type": "p",
        "text": "The pyramid is a shape, not a law, and it has been argued about for a decade ([Martin Fowler](https://martinfowler.com/articles/practical-test-pyramid.html)). The practical reading for an e-commerce team is simpler: anything that can be verified without a browser should be, because browser tests are slower, flakier and more expensive to maintain. Reserve end-to-end tests for journeys where several systems meet — search to cart, cart to checkout, checkout to confirmation — and for the payment paths where a failure costs real money."
      },
      {
        "type": "h2",
        "text": "The habits that keep a suite trustworthy"
      },
      {
        "type": "checklist",
        "title": "A regression suite health check",
        "items": [
          "Each test creates the data it needs and cleans up after itself — no test depends on another test's leftovers.",
          "Tests do not depend on execution order and can run in parallel, which removes a whole class of phantom failures.",
          "Waits are event-based, not fixed sleeps: Playwright's actionability checks and auto-retrying assertions exist to make this the default ([Playwright](https://playwright.dev/docs/actionability)).",
          "Selectors target what a user sees — roles and accessible names — rather than CSS classes that a theme update will rename ([Playwright best practices](https://playwright.dev/docs/best-practices), [Cypress guidance](https://docs.cypress.io/app/core-concepts/best-practices)).",
          "Flaky tests are quarantined with a named owner and a deadline, and every retry is logged instead of hidden.",
          "The suite is pruned monthly: obsolete cases removed, overlapping assertions merged, new coverage added for each escaped defect."
        ]
      },
      {
        "type": "p",
        "text": "Flaky tests deserve their own sentence, because they are how regression suites die. A test that passes on the second attempt teaches the team to press re-run, and once re-running is normal, failures stop being information. Treat instability as a defect in the test, not a nuisance in the pipeline."
      },
      {
        "type": "h2",
        "text": "What to measure"
      },
      {
        "type": "table",
        "headers": [
          "Metric",
          "Question it answers",
          "How to read it"
        ],
        "rows": [
          [
            "Escaped defect rate",
            "How many defects reached production relative to all defects found?",
            "A trend, not a target; one bad release is noise"
          ],
          [
            "Flaky test percentage",
            "What share of tests disagree with themselves on unchanged code?",
            "Keep it falling; a rising line predicts distrust"
          ],
          [
            "Suite duration",
            "How long does feedback take after a change?",
            "Track median and slowest runs, retries included"
          ],
          [
            "Critical-path coverage",
            "Which journey and configuration combinations were actually exercised?",
            "Report it next to test count, never instead of it"
          ],
          [
            "Time to detect",
            "How quickly is a known failure class caught?",
            "Measure with a seeded fault, not with a feeling"
          ]
        ],
        "caption": "Table 4 — five metrics that describe a regression practice honestly."
      },
      {
        "type": "p",
        "text": "None of these numbers should be used as a performance target for individuals. They describe the system, and the system includes the release process, the environment, the test data and the amount of time the team is given. A suite that is measured but not maintained will optimise the metric and lose the protection."
      },
      {
        "type": "h2",
        "text": "A 30-day plan to get started"
      },
      {
        "type": "p",
        "text": "If the current practice is “run everything before release, and hope”, thirty days is enough to make it deliberate."
      },
      {
        "type": "list",
        "items": [
          "Week 1 — inventory. List the change types you ship and the business-critical journeys. Pick five journeys you would not release without.",
          "Week 2 — baseline. Run the existing suite and record duration, pass rate and every flaky test with its owner. Fix two flakes; delete tests that no longer assert anything.",
          "Week 3 — scope. Add a trigger table to the repository (like Table 2) and wire the impacted-tests run into CI. Keep a nightly full run.",
          "Week 4 — review. Write one impact note per release, compare escaped defects against the selected scope, and prune the suite. Repeat monthly."
        ],
        "ordered": true
      },
      {
        "type": "p",
        "text": "That is the whole method: decide what to re-run on purpose, keep the suite fast enough that people actually run it, and write down what you chose not to test. The last part is what turns regression testing from a habit into a discipline."
      },
      {
        "type": "h2",
        "text": "Where this fits on a store"
      },
      {
        "type": "p",
        "text": "The same loop applies to storefront work, with the stakes attached to specific screens. For a deeper look at the platform-specific cases, see [regression testing for Shopify stores](/shopify-regression-testing), [checkout testing](/shopify-checkout-testing) and the broader [e-commerce QA practice](/ecommerce-qa-testing). The companion article on [AI adoption and the QA gate](/blogs/ai-adoption-velocity-qa-gate) covers what changes when the code is generated faster than a team can review it."
      },
      {
        "type": "p",
        "text": "One last reframing. Regression testing is usually described as protection against change, but it is really protection for change. Teams that can re-run a trustworthy suite in minutes ship more often, because they are not gambling on every deploy. The suite is not the brake; it is what makes the accelerator safe to press."
      },
      {
        "type": "links",
        "title": "Related reading",
        "items": [
          {
            "text": "Classic Outlook vs new Outlook: compatibility and regression testing",
            "href": "/blogs/classic-vs-new-outlook-compatibility-regression-testing"
          },
          {
            "text": "AI adoption velocity: the QA gate before enterprise use",
            "href": "/blogs/ai-adoption-velocity-qa-gate"
          },
          {
            "text": "All Technology articles",
            "href": "/blogs/category/technology"
          }
        ]
      },
      {
        "type": "cta",
        "title": "Want this written for your store?",
        "text": "A regression plan grounded in your release rhythm, your money path and the changes you actually ship — not a template.",
        "href": "/contact",
        "label": "Talk through your regression plan"
      }
    ],
    "faq": [
      {
        "question": "What is regression testing in simple words?",
        "answer": "Regression testing is re-running tests that already passed after a change, to check that the change did not break anything that used to work. It protects existing behaviour rather than verifying the new feature itself."
      },
      {
        "question": "What is the difference between regression testing and retesting?",
        "answer": "Retesting (confirmation testing) checks that a specific reported defect is fixed. Regression testing checks that the fix, or any other change, did not break something else. Retesting comes first; regression testing follows it and repeats after later changes."
      },
      {
        "question": "How do you decide which tests to re-run?",
        "answer": "Start from the change and trace its blast radius, then rank the affected areas by business cost and likelihood of failure. Small suites can simply run in full. Larger ones combine impacted-test selection on every commit with a nightly full run and a complete matrix before a major release."
      },
      {
        "question": "Is regression testing only for code changes?",
        "answer": "No. Configuration changes, dependency upgrades, theme or CSS edits, content changes and third-party script updates can all change behaviour. If it can alter what a customer sees or does, it can cause a regression."
      },
      {
        "question": "How often should regression tests run?",
        "answer": "As often as the release rhythm requires: impacted tests on every commit, the full suite nightly, and the complete set before a release that touches shared systems or the money path. The goal is feedback fast enough that people act on it."
      },
      {
        "question": "Why do regression suites become unreliable?",
        "answer": "Usually through flaky tests, shared or stale test data, order-dependent cases, fixed sleeps and suites that only grow. Quarantine flakes with an owner and a deadline, isolate data per test, prune obsolete cases, and log every retry instead of hiding it."
      }
    ],
    "sources": [
      {
        "label": "ISTQB Glossary — regression testing",
        "url": "https://glossary.istqb.org/en_US/term/regression-testing"
      },
      {
        "label": "Microsoft Learn — speed up testing with Test Impact Analysis",
        "url": "https://learn.microsoft.com/en-us/azure/devops/pipelines/test/test-impact-analysis"
      },
      {
        "label": "Martin Fowler — the practical test pyramid",
        "url": "https://martinfowler.com/articles/practical-test-pyramid.html"
      },
      {
        "label": "Playwright — auto-waiting and actionability",
        "url": "https://playwright.dev/docs/actionability"
      },
      {
        "label": "Playwright — test best practices",
        "url": "https://playwright.dev/docs/best-practices"
      },
      {
        "label": "Cypress — core concepts and best practices",
        "url": "https://docs.cypress.io/app/core-concepts/best-practices"
      }
    ]
  },
  {
    "id": 9512,
    "title": "E-Commerce Accessibility Testing: A WCAG 2.2 Guide for Online Stores",
    "slug": "ecommerce-accessibility-testing-wcag-22-guide",
    "excerpt": "What accessibility testing actually means for an online store: the six failures behind most barriers, the four passes a real audit needs, the numbers to check, and a release checklist.",
    "articleType": "guide",
    "category": "Technology",
    "tags": [
      "accessibility testing",
      "WCAG 2.2",
      "e-commerce",
      "Shopify",
      "screen reader",
      "keyboard navigation"
    ],
    "projectSlug": "",
    "projectTitle": "",
    "primaryKeyword": "e-commerce accessibility testing",
    "searchIntent": "informational — how to test an online store against WCAG 2.2 and what to fix first",
    "metaTitle": "E-Commerce Accessibility Testing: A WCAG 2.2 Guide",
    "titleAbsolute": true,
    "metaDescription": "How to test a store for WCAG 2.2 accessibility: the six errors behind most failures, keyboard and screen-reader passes, contrast numbers and a release gate.",
    "heroImage": "",
    "heroAlt": "",
    "author": "ABDULREHMAN",
    "authorRole": "Founder & QA Lead",
    "publishedAt": "2026-11-12T09:00:00Z",
    "readingTime": 7,
    "featured": false,
    "body": [
      {
        "type": "p",
        "text": "Accessibility testing is often filed under compliance, which is the wrong shelf. The people it serves are not a legal category; they are customers who browse with a keyboard, a screen reader, a magnifier or a switch, and they buy things. When a store's product page cannot be operated without a mouse, the loss is commercial before it is legal: an interested buyer reaches the add-to-cart button and cannot press it."
      },
      {
        "type": "callout",
        "title": "The short answer",
        "text": "E-commerce accessibility testing is the practice of checking that a store can be found, understood and bought from using assistive technology. The technical benchmark is WCAG — most legal regimes point at Level AA, and WCAG 2.2 is the current version ([W3C](https://www.w3.org/TR/WCAG22/)). Testing means four passes: automated scan, keyboard only, screen reader, and zoom/reflow."
      },
      {
        "type": "h2",
        "text": "Why online stores have further to go"
      },
      {
        "type": "p",
        "text": "WebAIM's annual study of the top one million home pages is the closest thing the industry has to a baseline, and its 2026 edition is not flattering. Across the sample, 95.9 percent of home pages had at least one detectable WCAG failure, averaging 56.1 errors each ([WebAIM Million 2026](https://webaim.org/projects/million/)). The shopping category did worse than the average: 71.0 errors per page, 26.6 percent above the baseline."
      },
      {
        "type": "p",
        "text": "The more useful finding is how concentrated the failures are. Six problem types account for 96% of everything the automated engine detected — and they have stayed roughly the same for seven years. That is good news, because it means a relatively short checklist removes most of the damage."
      },
      {
        "type": "table",
        "headers": [
          "Failure (share of home pages)",
          "What it looks like in a store",
          "WCAG criterion"
        ],
        "rows": [
          [
            "Low-contrast text — 83.9%",
            "Grey price text, pale “sold out” labels, white text on a photo",
            "1.4.3 Contrast (Minimum)"
          ],
          [
            "Missing image alt text — 53.1%",
            "Product images with no alternative, so a screen reader says “image”",
            "1.1.1 Non-text Content"
          ],
          [
            "Missing form labels — 51%",
            "Search boxes and checkout fields labelled only by placeholder text",
            "1.3.1, 3.3.2 Labels or Instructions"
          ],
          [
            "Empty links — 46.3%",
            "Icon-only links — cart, account, social — with nothing to announce",
            "2.4.4 Link Purpose"
          ],
          [
            "Empty buttons — 30.6%",
            "“+” and “−” quantity steppers, carousel arrows, close icons",
            "4.1.2 Name, Role, Value"
          ],
          [
            "Missing page language — 13.5%",
            "No lang attribute, so a screen reader guesses the pronunciation",
            "3.1.1 Language of Page"
          ]
        ],
        "caption": "Table 1 — the six failures behind most detected problems, with their storefront form.",
        "note": "Percentages are home pages affected in WebAIM's February 2026 sample of 1,000,000 sites. They describe home pages, not checkout screens — where the stakes are higher."
      },
      {
        "type": "p",
        "text": "A store's home page is the easiest page to pass and the least important to get right. The failures that cost money sit deeper: a variant picker that only responds to a mouse, a cart drawer that traps keyboard focus, a discount field whose error message appears silently, a payment step whose “continue” button has no accessible name. None of that shows up in a home-page average."
      },
      {
        "type": "h2",
        "text": "What the law actually requires — and what it does not"
      },
      {
        "type": "p",
        "text": "Three frameworks come up in almost every conversation, and they are easy to blur together."
      },
      {
        "type": "p",
        "text": "The European Accessibility Act (Directive (EU) 2019/882) covers e-commerce services offered to consumers in the EU, and it does not name WCAG directly. It points to the harmonised European standard EN 301 549, which carries WCAG 2.1 Level AA for web content ([European Commission](https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/european-accessibility-act-eaa_en), [EN 301 549 V3.2.1](https://www.etsi.org/deliver/etsi_en/301500_301599/301549/03.02.01_60/en_301549v030201p.pdf)). Being outside the EU does not opt a store out: the Act follows the service offered to EU consumers, not the company's address ([EUR-Lex](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32019L0882))."
      },
      {
        "type": "p",
        "text": "In the United States, the Department of Justice's 2024 web rule made WCAG 2.1 Level AA the technical standard for state and local government websites and apps — not for private stores. Its compliance dates were extended in April 2026 to April 2027 and April 2028, depending on population ([ADA.gov](https://www.ada.gov/resources/2024-03-08-web-rule/)). Private-sector websites remain covered by Title III of the ADA, where the practical benchmark in litigation is usually WCAG 2.1 or 2.2 AA, but there is no single regulation that fixes the standard."
      },
      {
        "type": "p",
        "text": "Two honest conclusions follow. First, WCAG 2.2 Level AA is the sensible engineering target: it is testable, it is what most frameworks reference, and it is stricter than 2.1 rather than looser. Second, conformance is not the same as usability. A store can pass every automated check and still be miserable to use with a screen reader; the manual passes exist precisely because the standard cannot be reduced to a scan."
      },
      {
        "type": "h2",
        "text": "The four passes that make up a real audit"
      },
      {
        "type": "p",
        "text": "An accessibility test that stops at an automated scan is a smoke test. A defensible audit uses four passes, in this order, because each one finds what the previous pass cannot."
      },
      {
        "type": "html",
        "html": "<figure class=\"qa-fig\"><div class=\"qa-fig-scroll\"><svg class=\"qa-svg\" viewBox=\"0 0 900 486\" role=\"img\" aria-labelledby=\"fig-a11y-t fig-a11y-d\">\n<title id=\"fig-a11y-t\">The four accessibility test passes</title>\n<desc id=\"fig-a11y-d\">Four passes: automated scan, keyboard only, screen reader, and zoom and reflow. Each row lists what that pass finds and what it cannot see.</desc>\n<rect class=\"box\" x=\"30\" y=\"26\" width=\"840\" height=\"96\" rx=\"14\"/>\n<circle class=\"badge\" cx=\"66\" cy=\"74\" r=\"19\"/><text class=\"badgeText\" x=\"66\" y=\"81\" text-anchor=\"middle\" font-size=\"17\">1</text>\n<text class=\"k\" x=\"100\" y=\"64\" font-size=\"19\">Automated scan — axe, WAVE, Lighthouse</text>\n<text class=\"d\" x=\"100\" y=\"90\" font-size=\"14.5\">Finds: missing alt text and labels, weak contrast, broken ARIA, duplicate IDs.</text>\n<text class=\"e\" x=\"100\" y=\"110\" font-size=\"14.5\">Cannot see: whether a name makes sense, reading order, traps, or task clarity.</text>\n<rect class=\"box\" x=\"30\" y=\"138\" width=\"840\" height=\"96\" rx=\"14\"/>\n<circle class=\"badge\" cx=\"66\" cy=\"186\" r=\"19\"/><text class=\"badgeText\" x=\"66\" y=\"193\" text-anchor=\"middle\" font-size=\"17\">2</text>\n<text class=\"k\" x=\"100\" y=\"176\" font-size=\"19\">Keyboard only — no mouse</text>\n<text class=\"d\" x=\"100\" y=\"202\" font-size=\"14.5\">Finds: invisible focus, focus traps, unreachable controls, broken skip links.</text>\n<text class=\"e\" x=\"100\" y=\"222\" font-size=\"14.5\">Cannot see: how a screen reader names a component, or what it hears on updates.</text>\n<rect class=\"box\" x=\"30\" y=\"250\" width=\"840\" height=\"96\" rx=\"14\"/>\n<circle class=\"badge\" cx=\"66\" cy=\"298\" r=\"19\"/><text class=\"badgeText\" x=\"66\" y=\"305\" text-anchor=\"middle\" font-size=\"17\">3</text>\n<text class=\"k\" x=\"100\" y=\"288\" font-size=\"19\">Screen reader — NVDA or VoiceOver</text>\n<text class=\"d\" x=\"100\" y=\"314\" font-size=\"14.5\">Finds: nonsense names, silent cart updates, broken semantics, reading order.</text>\n<text class=\"e\" x=\"100\" y=\"334\" font-size=\"14.5\">Cannot see: contrast, overlap, clipped text — the visual failures.</text>\n<rect class=\"box\" x=\"30\" y=\"362\" width=\"840\" height=\"96\" rx=\"14\"/>\n<circle class=\"badge\" cx=\"66\" cy=\"410\" r=\"19\"/><text class=\"badgeText\" x=\"66\" y=\"417\" text-anchor=\"middle\" font-size=\"17\">4</text>\n<text class=\"k\" x=\"100\" y=\"400\" font-size=\"19\">Zoom and reflow — 200%, then 320px</text>\n<text class=\"d\" x=\"100\" y=\"426\" font-size=\"14.5\">Finds: clipping, overlap, sticky UI covering controls, horizontal scrolling.</text>\n<text class=\"e\" x=\"100\" y=\"446\" font-size=\"14.5\">Cannot see: whether the flow is understandable, or what assistive tech announces.</text>\n</svg></div><figcaption>Figure 1 — four passes, four kinds of evidence. No single technique is sufficient.</figcaption></figure>"
      },
      {
        "type": "h3",
        "text": "Pass 1 — automated scan"
      },
      {
        "type": "p",
        "text": "Run axe, WAVE or Lighthouse across the key templates: home, collection, product, cart, search, account and one content page. Automation is fast, repeatable and good at the mechanical failures — missing alt text, missing labels, low contrast in flat CSS, invalid ARIA. Treat the output as a list of candidates, not a verdict. WebAIM states the limitation plainly: “Absence of detected errors does not indicate that a page is accessible or conformant.”"
      },
      {
        "type": "h3",
        "text": "Pass 2 — keyboard only"
      },
      {
        "type": "p",
        "text": "Put the mouse away and complete a purchase with Tab, Shift+Tab, Enter, Space and the arrow keys. This pass finds the failures that hurt most: a skip link that does not appear, a focus ring removed by theme CSS, a mega-menu that closes when focus moves into it, a cart drawer that never receives focus, a dialog with no way out. Watch the focus order as carefully as the focus style — on a product page, focus should move from title to gallery to variant picker to quantity to add-to-cart in the order a customer would decide."
      },
      {
        "type": "h3",
        "text": "Pass 3 — screen reader"
      },
      {
        "type": "p",
        "text": "Test with at least one real screen reader — NVDA on Windows, VoiceOver on macOS or iOS — not a browser extension that reads the accessibility tree aloud. Listen for the things a visual check cannot reveal: whether a product card announces its name, price and availability as one coherent item; whether selecting a size announces the price change; whether “added to cart” is spoken at all. Dynamic updates without a focus change need a live region ([MDN](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions)), and the polite setting is almost always the right one: it waits for the user to pause instead of interrupting."
      },
      {
        "type": "h3",
        "text": "Pass 4 — zoom and reflow"
      },
      {
        "type": "p",
        "text": "Zoom to 200% and then to 400%, and check the page at a 320 CSS-pixel viewport. Content should reflow into one column without horizontal scrolling, nothing should overlap, and no control should become unreachable. This pass catches sticky headers that eat half a phone screen, cookie bars that cover the checkout button, and text baked into images that turns to mush when enlarged."
      },
      {
        "type": "table",
        "headers": [
          "Technique",
          "Finds well",
          "Cannot find"
        ],
        "rows": [
          [
            "Automated scan",
            "Missing alt text, labels, contrast in CSS, ARIA mistakes",
            "Whether an accessible name makes sense; order; usability"
          ],
          [
            "Keyboard-only pass",
            "Focus traps, invisible focus, unreachable controls, skip links",
            "How a screen reader announces a component"
          ],
          [
            "Screen reader pass",
            "Nonsense names, silent updates, broken semantics, reading order",
            "Visual issues such as contrast or overlap"
          ],
          [
            "Zoom and reflow",
            "Clipping, overlap, horizontal scroll, unreadable text in images",
            "Cognitive load and task clarity"
          ]
        ],
        "caption": "Table 2 — what each pass can and cannot tell you. No single technique is sufficient."
      },
      {
        "type": "h2",
        "text": "Contrast: the numbers worth memorising"
      },
      {
        "type": "p",
        "text": "Contrast is the most common failure in the WebAIM sample, and the easiest to check if you know three numbers."
      },
      {
        "type": "table",
        "headers": [
          "Element",
          "Minimum ratio",
          "Notes"
        ],
        "rows": [
          [
            "Normal body text",
            "4.5 : 1",
            "Applies to prices, descriptions, policies — the text customers actually read"
          ],
          [
            "Large text (18pt, or 14pt bold)",
            "3 : 1",
            "Larger headings and hero copy; do not stretch the definition"
          ],
          [
            "Icons, input borders, focus indicators",
            "3 : 1",
            "A focus ring that is invisible is not a focus indicator"
          ]
        ],
        "caption": "Table 3 — WCAG 2.2 Level AA contrast thresholds (1.4.3 and 1.4.11)."
      },
      {
        "type": "html",
        "html": "<figure class=\"qa-fig\"><div class=\"qa-fig-scroll\"><svg class=\"qa-svg\" viewBox=\"0 0 900 300\" role=\"img\" aria-labelledby=\"fig-con-t fig-con-d\">\n<title id=\"fig-con-t\">Contrast ratios that pass and fail</title>\n<desc id=\"fig-con-d\">Three sample text and background pairs on the site's own background: 16.8 to 1 passes comfortably, 5.6 to 1 passes AA, and 2.9 to 1 fails the 4.5 to 1 threshold for body text.</desc>\n<rect x=\"30\" y=\"30\" width=\"270\" height=\"120\" rx=\"12\" fill=\"#F5F3ED\" stroke=\"#B7B3AA\"/>\n<text x=\"54\" y=\"82\" font-size=\"27\" font-weight=\"700\" fill=\"#111310\">Ships in 2 days</text>\n<text x=\"54\" y=\"112\" font-size=\"15\" fill=\"#111310\">#111310 on #F5F3ED</text>\n<text class=\"k\" x=\"30\" y=\"180\" font-size=\"16\">16.8 : 1 — AAA</text>\n<text class=\"d\" x=\"30\" y=\"204\" font-size=\"14\">Body copy, prices, policy text.</text>\n<rect x=\"315\" y=\"30\" width=\"270\" height=\"120\" rx=\"12\" fill=\"#F5F3ED\" stroke=\"#B7B3AA\"/>\n<text x=\"339\" y=\"82\" font-size=\"25\" font-weight=\"600\" fill=\"#5E625B\">Ships in 2 days</text>\n<text x=\"339\" y=\"112\" font-size=\"15\" fill=\"#5E625B\">#5E625B on #F5F3ED</text>\n<text class=\"k\" x=\"315\" y=\"180\" font-size=\"16\">5.6 : 1 — AA</text>\n<text class=\"d\" x=\"315\" y=\"204\" font-size=\"14\">Secondary text: 4.5 : 1 is the floor.</text>\n<rect x=\"600\" y=\"30\" width=\"270\" height=\"120\" rx=\"12\" fill=\"#F5F3ED\" stroke=\"#B7B3AA\"/>\n<text x=\"624\" y=\"82\" font-size=\"25\" font-weight=\"600\" fill=\"#8C9089\">Ships in 2 days</text>\n<text x=\"624\" y=\"112\" font-size=\"15\" fill=\"#8C9089\">#8C9089 on #F5F3ED</text>\n<text class=\"k\" x=\"600\" y=\"180\" font-size=\"16\">2.9 : 1 — fails AA</text>\n<text class=\"d\" x=\"600\" y=\"204\" font-size=\"14\">Placeholder-grey body text is a defect.</text>\n<text class=\"m\" x=\"450\" y=\"262\" text-anchor=\"middle\">WCAG 2.2 — 1.4.3 CONTRAST (MINIMUM): 4.5 : 1 NORMAL TEXT, 3 : 1 LARGE TEXT</text>\n</svg></div><figcaption>Figure 2 — three real ratios on this site's own background: 16.8 : 1, 5.6 : 1 and a 2.9 : 1 grey that fails AA for body text.</figcaption></figure>"
      },
      {
        "type": "p",
        "text": "Two practical traps sit outside what scanners measure. Text over a photograph needs checking against the worst part of the image, not the average — a hero caption that passes on a bright crop can fail on the dark one used in the campaign variant. And disabled states still need to be distinguishable; “grey on grey” is not a design language, it is a missing state."
      },
      {
        "type": "h2",
        "text": "The WCAG 2.2 additions that hit stores hardest"
      },
      {
        "type": "p",
        "text": "WCAG 2.2 was published as a W3C Recommendation in December 2024 and adds nine success criteria while retiring one (4.1.1 Parsing). Four of the additions land directly on e-commerce interfaces ([WCAG 2.2](https://www.w3.org/TR/WCAG22/))."
      },
      {
        "type": "table",
        "headers": [
          "Criterion",
          "What it asks",
          "Store example"
        ],
        "rows": [
          [
            "2.5.7 Dragging Movements (AA)",
            "Any drag action needs a single-pointer alternative",
            "Image zoom or a slider that only works by dragging"
          ],
          [
            "2.5.8 Target Size (AA)",
            "Pointer targets at least 24 × 24 CSS pixels, with spacing exceptions",
            "Tiny variant swatches and “remove item” icons in the cart"
          ],
          [
            "2.4.11 Focus Not Obscured (AA)",
            "A focused element must not be hidden by your own sticky UI",
            "Sticky header covering the field being edited"
          ],
          [
            "3.3.8 Accessible Authentication (AA)",
            "No cognitive test as the only way to sign in",
            "A puzzle CAPTCHA with no accessible alternative"
          ]
        ],
        "caption": "Table 4 — WCAG 2.2 criteria that routinely fail on storefronts."
      },
      {
        "type": "h2",
        "text": "Accessibility statements and honest reporting"
      },
      {
        "type": "p",
        "text": "If you sell into the EU, expect to publish an accessibility statement: what standard you aimed for, what is known not to conform, how the assessment was done, and how a customer can report a barrier. The worst version of this document is a claim of full conformance that nobody tested. The useful version names the gaps, gives a contact route, and has a date on it."
      },
      {
        "type": "p",
        "text": "Treat reported barriers as production defects with the same severity scale you use for broken checkout. A customer who cannot complete an order because the discount field is unlabelled has found a revenue bug, not a nitpick — and they are usually the only person who can see it."
      },
      {
        "type": "h2",
        "text": "A release checklist for storefront changes"
      },
      {
        "type": "checklist",
        "title": "Run before any storefront release",
        "items": [
          "Every image has an alt text that describes its purpose — product, lifestyle, icon — with decorative images marked empty.",
          "Every form control has a visible, programmatically associated label; placeholders are hints, not labels.",
          "The full purchase path completes with the keyboard alone, and focus is always visible.",
          "The cart drawer and every modal move focus in, keep it in, close on Escape, and return focus to the trigger.",
          "Price, availability and “added to cart” changes are announced through a polite live region.",
          "Text meets 4.5:1 (3:1 for large text); icons and focus rings meet 3:1.",
          "The page works at 200% zoom and 320px width without horizontal scrolling.",
          "Icon-only links and buttons have accessible names — not “link”, not “button”.",
          "The page has one H1, a logical heading order, and a lang attribute.",
          "An automated scan is clean, and one manual pass has been done on the changed template."
        ]
      },
      {
        "type": "p",
        "text": "That last item is the one teams skip. A scan on a template you did not change proves nothing about the change you just shipped; the manual pass is where the evidence lives."
      },
      {
        "type": "h2",
        "text": "What this looks like on a Shopify store"
      },
      {
        "type": "p",
        "text": "Shopify removes some accessibility work — checkout is largely platform-controlled — and adds others: theme components, app embeds, custom variant pickers and third-party chat widgets all bring their own markup. The practical approach is to audit the theme, then the apps, then the checkout that the platform renders. Our notes on [Shopify accessibility testing](/shopify-accessibility-testing), [checkout testing](/shopify-checkout-testing) and [e-commerce QA](/ecommerce-qa-testing) go deeper on each layer."
      },
      {
        "type": "p",
        "text": "None of this requires a rebuild. It requires deciding that a customer with a keyboard or a screen reader is a customer, and then testing the store the way they experience it. The same discipline that catches a broken add-to-cart catches an inaccessible one — the difference is who gets to buy."
      },
      {
        "type": "links",
        "title": "Related reading",
        "items": [
          {
            "text": "Shopify accessibility testing: the service page and scope",
            "href": "/shopify-accessibility-testing"
          },
          {
            "text": "Classic Outlook vs new Outlook: compatibility and regression testing",
            "href": "/blogs/classic-vs-new-outlook-compatibility-regression-testing"
          },
          {
            "text": "Enterprise email security 2026: lessons from CISA AA25-239A",
            "href": "/blogs/enterprise-email-security-2026-cisa-aa25-239a-continuous-qa"
          }
        ]
      },
      {
        "type": "cta",
        "title": "Need an accessibility pass on your store?",
        "text": "A WCAG 2.2 AA audit of the templates that matter, with reproducible findings, severity and a fix list your developers can act on.",
        "href": "/contact",
        "label": "Request an accessibility audit"
      }
    ],
    "faq": [
      {
        "question": "What is e-commerce accessibility testing?",
        "answer": "It is the practice of testing a storefront with the tools real customers use — keyboard, screen reader, zoom, voice control — to confirm that products can be found, understood and bought. The usual benchmark is WCAG 2.2 Level AA."
      },
      {
        "question": "Which WCAG level should an online store target?",
        "answer": "Level AA. It is the level most laws and standards reference, including the EN 301 549 standard behind the European Accessibility Act and the DOJ rule for public-sector sites. Level AAA is not a realistic target for a whole storefront."
      },
      {
        "question": "Is an automated scan enough?",
        "answer": "No. Automation catches mechanical failures such as missing alt text and labels, but it cannot tell whether an accessible name makes sense, whether the reading order is logical, or whether a flow is usable. A real audit adds keyboard, screen-reader and zoom passes."
      },
      {
        "question": "Does the European Accessibility Act apply to stores outside the EU?",
        "answer": "It applies to e-commerce services offered to consumers in the EU, so a store based elsewhere can be in scope if it sells to EU customers. The Act references EN 301 549, which incorporates WCAG 2.1 Level AA for web content."
      },
      {
        "question": "How do I test a Shopify store's checkout for accessibility?",
        "answer": "Start with the theme and app embeds you control, then test the platform checkout as a customer would: complete an order with a keyboard, then with a screen reader, then at 200% zoom. Shopify controls much of the checkout markup, so document what you can fix and what must be reported upstream."
      },
      {
        "question": "How often should accessibility be retested?",
        "answer": "On every change to a template, component, app or checkout step, plus a full manual audit at least annually. Automated scans can run in CI on every build; the manual passes need a schedule and an owner."
      }
    ],
    "sources": [
      {
        "label": "W3C — Web Content Accessibility Guidelines (WCAG) 2.2",
        "url": "https://www.w3.org/TR/WCAG22/"
      },
      {
        "label": "W3C WAI — How to Meet WCAG 2.2 (quick reference)",
        "url": "https://www.w3.org/WAI/WCAG22/quickref/"
      },
      {
        "label": "ETSI — EN 301 549 V3.2.1, accessibility requirements for ICT",
        "url": "https://www.etsi.org/deliver/etsi_en/301500_301599/301549/03.02.01_60/en_301549v030201p.pdf"
      },
      {
        "label": "European Commission — European Accessibility Act",
        "url": "https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/european-accessibility-act-eaa_en"
      },
      {
        "label": "EUR-Lex — Directive (EU) 2019/882",
        "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32019L0882"
      },
      {
        "label": "WebAIM — The WebAIM Million 2026",
        "url": "https://webaim.org/projects/million/"
      },
      {
        "label": "MDN — ARIA live regions",
        "url": "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions"
      },
      {
        "label": "ADA.gov — web accessibility rule fact sheet",
        "url": "https://www.ada.gov/resources/2024-03-08-web-rule/"
      }
    ]
  }
];
