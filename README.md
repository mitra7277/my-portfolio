# Mitranjan Kumar · Developer Portfolio

React portfolio with project case studies, live demos and automated checks for project links and visibility.

[Visit the portfolio](https://my-portfolio-five-flame-40.vercel.app/)

![Mitranjan Kumar · Developer Portfolio interface](docs/screenshots/portfolio-after-desktop.png)

Each project has a structured record that drives its card and detail page. A visitor can move from the problem statement to screenshots, a live demo or public source where available.

## How it works

- Keep project slugs, links and evidence together in a single JavaScript inventory.
- Render case studies from reusable React components with a separate component for project visuals.
- Check uniqueness, valid HTTPS links and visibility rules before building with Vite.

## Run locally

Use Node.js 22.23 or later in the 22.x line and npm. From the repository root run

```sh
npm ci
npm run dev
```

Use the local URL printed by Vite. Keep the default public build settings for this walkthrough.

## Verify the result

```sh
npm test
npm run build
npm run preview
```

Open a project from the gallery and refresh its detail page. Confirm that only the intended links and media appear. The unit tests check link structure. Live availability needs a separate check.

## Code guide

See [project data](src/data/projects.js), [detail view](src/components/ProjectDetail.jsx), [inventory tests](src/data/projects.test.js) and [browser QA](scripts/browser-qa.js).

## Scope

The regular build keeps preview features disabled. Review screenshots and external destinations before making any new project record public.

[Earlier build and maintenance notes](https://github.com/mitra7277/my-portfolio/blob/46ef2ca6c8044360ac5f3b84ca379ec154c93971/README.md)
