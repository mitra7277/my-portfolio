# Mitranjan Studio

This branch extends the existing portfolio. The recruiter site still uses the original index, React entry point, Vite config, Vercel rewrite, résumé, project data and case studies. The commercial build has a separate HTML entry and reads the same owner, estimate, service-family, project and screenshot sources. The old commercial flag only controls the legacy preview. Leave Vercel on main.

## Run and publish

Use Node 22. Run `npm ci`, `npm test` and `npm run commercial`. Start `node scripts/preview.js` and open http://127.0.0.1:4288/ or /client-demo. Run `npm run local` and `node scripts/preview.js private` in a second terminal for http://127.0.0.1:4289/admin-demo. Use `npm run studio` for loopback development. The production command for the recruiter site is still `npm run build`.

For a separate Netlify project on the Free plan, select `feature/commercial-client-portal` as its branch. Use the repository root, `npm run commercial` and `commercial-dist`. The root netlify.toml sets Node, build, publish, CSP and permissions. Never upload the repository, legacy dist or local-preview as a site. A manual build needs the final site origin in URL before building. A Netlify build supplies DEPLOY_PRIME_URL or URL. Validate the canonical origin before promoting a preview. Check /client-demo, /services/01-01-business-website-development, /pricing, /projects/novabazaar, a missing path and /admin-demo after a refresh. Both missing paths must return HTTP 404.

Vite builds shared JS and CSS plus lazy portal, site, enquiry and PDF chunks. scripts/pages.js writes HTML shells with titles, descriptions, social tags, canonical URLs and JSON-LD. Directory indexes and a real 404 page replace a blanket SPA rewrite. The sitemap covers studio pages, categories and industries. Individual services, duplicate project case studies and the client demo are excluded from indexing. Body content needs JavaScript. Changing the origin requires rebuilding.

The existing repository included tracked legacy dist files and a historical cleanup warning in docs/security-and-implementation-audit.md. Do not deploy those files, copy Git history into the site or expose local environment files. A source snapshot can be created with git archive.

## Data and editing

- Source guide extraction uses PyMuPDF. From the repository root run `python scripts/extract.py "path/to/guide.pdf"`. Review the output before replacing a curated catalog. The script checks all section numbers and printed counts and requires 49 sections and 599 rows. IDs use the source category and row. Freeze an explicit mapping or add redirects before reordering, renaming or replacing the guide.
- studio/guide.json preserves category titles, summaries and service names. studio/data.js computes 10 navigation groups, IDs, slugs, related names, possible tools, use cases, deliverables and enquiry settings. Scope descriptions and examples are suggested at group level. The PDF does not validate personal expertise. Five existing web offerings are open for enquiry. Categories 40 and 43 have a provisional Planned label. Other items require consultation. Review these editorial choices before launch. There are no automatic service prices.
- src/data/estimate.js owns website ranges and optional features. studio/Enquire.jsx adds the line items, multi-service list, brief and exports. Maintenance, custom integrations and extra services require separate agreement. The wizard weights are in recommend(). The assistant uses local keyword matching. Neither sends prompts to an AI provider.
- Edit src/data/projects.js to change shared statuses, public destinations and cases. Store authorized screenshots under public/project-shots. Review effects on both builds. Product availability follows the existing records. ReflowLedger and SupplyMargin remain unverified. Paperwork Pilot AI remains in private testing. Never add a private source link as a demo.
- studio/Khata.jsx contains one module registry with 12 fictional interactive checklists. Add a renderer per category or swap in the verified owner's component behind the existing route. Preserve the demo label, session isolation and reset action. The originals, promotional artwork, exact features and device support were unavailable. The new screens do not represent their original implementation. No medical or client input is required.
- The public number is businessNumber in studio/data.js. Update its display in Enquire.jsx too. Email and career links come from src/data/portfolio.js and studio/data.js. WhatsApp and mail links prepare drafts. Long links can exceed app limits. Use the review text to shorten the brief. No inbound API stores leads. The form applies native constraints, length limits, consent, a honeypot and URI encoding. A future server needs its own validation, abuse limits and retention policy.
- studio/demo.js supplies fictional records. The demo reducer rejects duplicate receipts, stale balances and excess installments. Amounts here are illustrative whole rupees. Browser PDFs rasterize text for glyph coverage and are not tagged or selectable. Change templates in studio/pdf.js. No payment data inputs exist.
- Browser session storage uses separate keys for client, admin, discovery, cart, estimate and each prototype. Preferences are shared across screens on one origin. Reset Demo restores the current workspace. Never enter actual records. Anyone using the same browser session may see its data. Client and admin edits are intentionally independent. The local admin changes mock records only. Real configuration is versioned in source.
- English and Hindi controls cover key navigation, discovery, pricing, enquiry and portal actions. Source names, some prompts, admin controls, errors and long-form copy remain English. Review translations with a Hindi speaker before claiming full localization.

## Activation gates

All seven values in server/flags.json start false. The commercial build has no payment, auth or workspace API endpoints. Changing a UI value cannot switch on a server capability. Keep production credentials out of Vite variables.

| Flag | Prerequisites |
| --- | --- |
| clientAuthentication | Verified login, secure sessions, logout and revocation, tenant resolution, MFA for staff, server-enforced client and admin roles |
| projectManagement | Tenant-owned records, audit log, authorization tests for every read and write, backups and retention |
| livePayments | Merchant approval, tested provider, secrets, signed callbacks, ledger, reconciliation and refund operations |
| novaBazaarCheckout | Separately approved external order contract, trusted origin and session TTL, sandbox and release review |
| notifications | Verified addresses, consent, preferences, delivery provider, retries and unsubscribe |
| cloudFileStorage | Private tenant paths, file limits, scanning, expiring URLs and deletion policy |
| liveMessaging | Membership checks, moderation, rate limits, delivery status and retention |

## Payment roadmap

1. Confirm with the NovaBazaar owner which checkout version is deployed. Obtain separate approval for any changes. Agree on a test merchant, external order namespace, approved origins, webhook lifecycle, cancellation/refund policy, costs and eligibility for service sales. Store secrets only on the server. A public storefront does not prove settlement.
2. Implement the database, authentication and provider ports in server/adapter.js in a separate backend. This module is a fail-closed reference, with no installed payment provider, production HTTP handler or deployed database. Require an authenticated client, CSRF protection on mutations and tenant-scoped access. Resolve quote ID on the server. Lock the approved, unexpired version and installment. Store INR amounts in integer paise. Reject client prices and URL status. Generate independent UUID order and invoice references and enforce uniqueness per quote version and installment.
3. Bind a short-lived, single-use checkout to that reference, authenticated client, currency, exact amount and trusted merchant. The provider must support idempotent retries and restrict redirects to an exact allowlist of HTTPS checkout destinations. Never accept an arbitrary return URL. A return page reads authorized server state only.
4. Authenticate raw webhook bytes, timestamp and event identity using the provider's supported verification library. Fetch provider state server-side. Match amount, merchant, order, currency and payment identity. Atomically claim event and payment IDs, apply invoice credits and enqueue a receipt. Require transaction rollback, unique indexes and durable retry handling. Match cumulative refund amounts and reverse only the delta. Handle cancellation separately. Quarantine conflicting or late events for reconciliation. Periodically reconcile pending orders against provider records.
5. In a private test environment exercise denied cross-client reads, expired quotes, concurrent attempts, tampered requests, invalid signatures, retries, out-of-order events, partial/full refunds, cancellation and provider outages. Verify a receipt, audit trail and client-specific dashboard status. Obtain owner approval and review all costs before activation. Keep a kill switch for new sessions while reconciling outstanding events.

## QA and rollback

Run both preview commands above. With Chrome installed run `node scripts/studio-qa.js`. Set QA_DIR for a custom evidence folder. The suite uses fictional data and does not submit contact messages. Automated scans cannot establish full WCAG conformance. Run additional keyboard, assistive technology, real-device and remote deployment checks before general release.

The base checkpoint is 791edb1cce21cc324f2761322fa4aefbee3d001f, tagged locally as rollback/pre-commercial-portal. Leave main unchanged. Use `git switch main` to return to the recruiter source after saving edits. To undo a Netlify release, restore the last known-good deploy for the separate project or unpublish that new site. Do not reset shared history or change the existing Vercel deployment. No production data migration is required.
