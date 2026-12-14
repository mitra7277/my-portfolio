# Mitranjan Kumar — Portfolio

A React 18 and Vite portfolio for verified projects, academic work, and product experiments. The redesign keeps the existing Vite architecture; it does not migrate the site to Next.js.

## Local development

```sh
npm ci
npm run dev
```

The regular build hides commercial-preview sections:

```sh
npm run build
npm run preview
```

To inspect draft service and pricing content locally, run Vite with `VITE_ENABLE_COMMERCIAL_PREVIEW=true`. The prices are non-binding draft examples and must remain private until approved. This build flag is a display gate, not an access-control mechanism; never put confidential information in the preview content.

## Validation

```sh
npm test
npm run build
npm run qa:browser
npm run validate:links
npm run capture:projects
```

Browser QA uses the installed Chrome executable. Set `CHROME_PATH` if Chrome is installed elsewhere, `PORTFOLIO_TEST_URL` to point the QA runner at a different local server, and `PORTFOLIO_BEFORE_URL` to capture a comparison baseline. `npm run capture:projects` takes screenshots from the live public demo URLs recorded for selected projects.

## Project evidence

`src/data/projects.js` is the project inventory and source of truth for status labels, links, screenshots, and case-study content. Source links are intentionally omitted for projects whose public repositories contain data artifacts pending privacy review. Concept illustrations are labelled and are not represented as screenshots of finished products.

## Deployment

The redesign is on `feature/premium-portfolio-redesign`. Do not merge it into `main` or deploy it to production until the preview has been reviewed and approved. Vercel routing is configured for direct project-detail links. The public site's deployment, billing settings, and production functionality are not changed by this branch.
