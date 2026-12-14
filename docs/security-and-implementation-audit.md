# Portfolio security and implementation audit

## Executive summary

- The redesign remains on the existing React 18, Vite 6, Tailwind 4, and React Icons stack.
- Security containment was completed first on the public repository. The separately approved cleanup commit is `145fb8b` (`fix(security): ignore and remove browser artifacts`).
- The redesign was committed on `feature/premium-portfolio-redesign`, merged and pushed normally to `main`. Release commit `b96e9a0` is deployed to the existing Vercel production URL.
- All seven pre-existing portfolio projects remain represented. The expanded inventory contains 25 project records; statuses, links, screenshots, and case-study copy are kept explicit rather than inferred.
- Production build, focused data/estimator tests, browser interaction checks, seven viewport widths, and desktop/mobile axe scans pass.

## Security audit and containment

### Browser-profile artifacts

The initial report described 524 entries under `.chrome-debug-shot`. Inspection of the path inventory (without opening artifact contents) found `.chrome-debug` and `.chrome-debug-shot`, each with 209 files and 261 tree entries. The public `main` branch now removes both trees and ignores browser profiles, caches, sessions, cookie/login databases, environment files, and common private signing-key formats.

Containment used a fresh partial checkout after a temporary sparse-checkout validation fetched artifact blobs into its local Git object cache. No artifact contents were opened or copied to backups or external storage. The new checkout was checked against the prior artifact blob inventory and contained none of the 418 historical browser-artifact blobs.

**History warning:** the removed files remain reachable in older public Git history. History rewriting and force-pushing were not approved or performed. The normal cleanup commit does not erase prior blobs. If history cleanup is later authorized, coordinate a repository-wide filter-and-reclone procedure; review and rotate any credentials that may have been stored in historical files.

### Secret scan and public form credential

Redacted source and historical-file scans found no high-confidence credential-pattern matches outside the browser-profile paths. The old contact component contained a Web3Forms client access key; Web3Forms keys are designed for public browser-side form submissions, so it was not treated as a private server credential. The redesigned contact flow removes that integration and opens an email draft locally instead. No external form service receives or stores enquiry data.

### Privacy-aware project links and screenshots

- Student Performance Prediction and Travelling Website have no source links or screenshots while database/CSV artifacts in their public repositories await owner privacy review.
- Private projects are not linked to private repositories.
- Public screenshots were captured only from verified public pages for BizAgent AI, NovaBazaar, and Sky Ball. The Sky Ball capture dismissed its tutorial and optional-advertising consent panel; no user profile or browser data was captured.
- Other project cards use original abstract concept illustrations, explicitly labelled as illustrations rather than product screenshots.
- No placeholder `example.com` links remain in the source portfolio.

## Inventory and content

The 25 records are EduTrack, Agri-Rent, TourGuidePro, Loan Approval Prediction System, Customer Churn Prediction, AgriLink, Student Performance Prediction, House Price Prediction, EarnOn, ShopNexa, Travelling Website, BizAgent AI, Paperwork Pilot AI, GATE CSE Preparation Bot, NovaBazaar, S.A HUB SERVICE, ChatTime – AI Companion, ChangeBeacon, WebFreedom Pro, Sky Ball, Cloud Sprint, Prism Pop, Neon Drift, Scrap to Billionaire: Factory Empire, and Portfolio Website.

Where an official live page, store listing, or project-specific public repository was previously verified, its URL is linked directly. Missing and private URLs are left blank. Public repositories with potentially sensitive datasets remain unlinked until they receive a privacy review. Product ideas without a verified publication or release are not represented as launched.

## Implementation delivered

- Original responsive editorial design with accessible navigation, keyboard-operable work menus, mobile drawer, theme and English/Hindi controls.
- Searchable/filterable 25-project archive, selected-work section, direct project case-study routes, status labels, source-availability notes, and related work.
- Original SVG/social-preview artwork, concept illustrations, verified public screenshots, route metadata, `robots.txt`, and generated sitemap.
- Services, illustrative industry demos, six-step process, and FAQ. Demo controls do not submit bookings or payments.
- The private preview has locally generated, non-binding estimates and an email-draft contact flow. The public build omits the services, demos, and estimator JavaScript chunks; only a build with `VITE_ENABLE_COMMERCIAL_PREVIEW=true` includes them. No commercial pricing or lead-generation UI is enabled in production. This is a presentation gate, not security access control.
- Existing resume download and verified education/career information are retained; phone and WhatsApp details are not exposed.
- Compatible Vite and source-map dependency updates resolve the initial development-dependency advisories.

## Verification

| Check | Result |
|---|---|
| `npm test` | Pass: estimator edge cases and project inventory/privacy invariants |
| `npm run build` | Pass: production assets and 26-URL sitemap generated |
| `npm audit` | Pass: 0 known vulnerabilities |
| `npm run validate:links` | Pass: all 24 unique live, store, and source URLs returned HTTP 200 |
| Browser build/route checks | Pass: homepage, all 25 project case-study routes, cross-route anchors, and not-found route |
| Functional checks | Pass: all project cards, search/category/status filters, both mega menus, six service categories, eight demo concepts, all pricing types/complexities/add-ons, contact-copy flow, mobile drawer, themes, language, and gated commercial preview |
| Responsive checks | Pass: 320, 375, 390, 768, 1024, 1440, and 1920 CSS-pixel viewport widths without horizontal overflow |
| Accessibility | Pass: axe scans on desktop and mobile, including dark and light theme states |
| Link/image smoke checks | Pass: no `example.com` links and all included project screenshots decode |
| Production verification | Pass: Vercel reported deployment success for `b96e9a0`; live desktop/mobile checks confirmed all 25 projects, a case-study deep link, valid resume PDF, theme toggle, mobile navigation/contact fields, and no commercial sections |
| Before/after captures | `docs/screenshots/portfolio-before-desktop.png`, `portfolio-before-mobile.png`, `portfolio-after-desktop.png`, and `portfolio-after-mobile.png` |
| Project captures | `public/project-shots/bizagent-ai.jpg`, `novabazaar.jpg`, and `sky-ball.jpg` |

### Performance profile and Lighthouse

The original Lighthouse baseline measured performance 83 and Total Blocking Time 710 ms. Before the final refinement, commercial-preview runs ranged from 73–91 performance and 381–1,848 ms TBT. Trace profiles showed 1.1–3.0 s in style/layout, 0.38–0.90 s in script evaluation, and up to 770 ms in a single long task under Lighthouse's simulated 4× CPU slowdown.

The largest initial-render cost was the 25-card archive mounting with the page; theme state also propagated through the shared context and could re-render unrelated content. The archive now mounts as it approaches the viewport, while deep links force it ready before scrolling. Theme controls use a separate context and memoized root so theme changes do not re-render the archive. The initial dark theme is declared in HTML to avoid a redundant root-theme mutation after mount. Project screenshots are right-sized JPEGs with native lazy loading. The estimator remains a small, memoized pure calculation; browser QA verifies each control and its DOM update completes within 250 ms.

| Build/profile | Performance | Accessibility | Best Practices | SEO | TBT | LCP | Transfer |
|---|---:|---:|---:|---:|---:|---:|---:|
| Live mobile, no simulated throttling (three runs) | 100 / 100 / 100 | 100 | 100 | 100 | 28 / 65 / 0 ms | 1.024 / 0.892 / 0.505 s | 308 KiB |
| Live mobile, default simulated throttling (three runs) | 97 / 96 / 84 | 100 | 100 | 100 | 194 / 228 / 616 ms | 0.930 / 0.982 / 0.933 s | 308 KiB |
| Private commercial preview, earlier controlled local runs | 97 / 96 / 95 | 100 | 100 | 100 | 185 / 237 / 249 ms | 0.76 s | 311 KiB |

All reported runs had CLS 0. The default simulated mobile set did not reach 90+ in every run: the final outlier coincided with Style & Layout varying from 634 to 1,416 ms under 4× CPU slowdown. The same deployed build scored 100 in all three mobile runs without simulated throttling, with TBT 0–65 ms. The two profiles use different throttling and should not be compared as equivalent. The final standard build was checked after production compilation: the commercial UI is gated off and no lazy-loaded Services, DemoShowcase, or PricingEstimator component chunks are emitted.

The Vercel production status and live browser checks passed. Lighthouse results are machine- and throttling-dependent; the default simulated profile still showed one performance outlier and is reported as measured rather than omitted. This is not an independent security certification or approval of draft pricing.

## Remaining security and privacy follow-up

1. The committed security fix removes browser artifacts from the current tree, but those files remain reachable in older public Git history. History rewriting was not performed.
2. Privacy-review the **Student Performance Prediction** and **Travelling Website** repositories before linking source or publishing project-specific screenshots; no data artifacts were opened.
3. Keep the commercial preview disabled in public builds unless separately approved. No billing was enabled.
