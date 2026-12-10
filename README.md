# Jit Patel — IS117 Professional Portfolio

**Live portfolio:** [https://jit-patel-portfolio.vercel.app/](https://jit-patel-portfolio.vercel.app/)

A VitePress research site exploring emerging AI careers, job descriptions, and real opportunities across New York and New Jersey.

**GitHub Pages:** [AI Career Atlas](https://Jit380.github.io/is117005-portfolio-research/)

**Career portfolio:** [Jit Patel](https://jit380.github.io/is117005-portfolio-research/portfolio/) features [EKO](https://jit380.github.io/is117005-portfolio-research/portfolio/eko.html) and [AutoClarity](https://jit380.github.io/is117005-portfolio-research/portfolio/autoclarity.html). See the [Portfolio Plan](https://jit380.github.io/is117005-portfolio-research/plan.html) for decisions, evidence and peer retests.

## Personal portfolio

The static homepage and case studies live in `docs/public/portfolio/`. The [Plan](https://jit380.github.io/is117005-portfolio-research/plan.html) includes the presentation walkthrough, hosting comparison and peer-review record.

To add the approved headshot, upload `jit-patel-portrait.webp` to `docs/public/portfolio/` and replace the image in the `portrait` figure in `index.html`. Update its intrinsic dimensions, use `alt="Jit Patel"`, and remove the placeholder caption. Use a photo cleared for public use.

## Research scope

- AI engineering, forward deployed engineering (FDE), security, systems/IT, infrastructure, operations, evaluation, and governance.
- Internship, entry-level, mid-level, and senior opportunities.
- BLS occupation context, primary research, and individually verified employer postings.
- Exact source links, location and qualification details, and dates checked.

## Local development

Requires Node.js 22 or newer.

```sh
npm ci
npm run docs:dev
```

```sh
npm run docs:build
npm run docs:preview
```

Content lives in `docs/`; VitePress configuration and theme live in `docs/.vitepress/`.

## GitHub Pages

In repository Settings → Pages, select **GitHub Actions** as the build source. The included workflow builds and deploys pushes to `main`. The configured base path is `/is117005-portfolio-research/`.

## Vercel professional portfolio

Import this repository into a personal Vercel Hobby project using the repository owner's GitHub connection. Use the repository root and `main` for production. The checked-in Vercel configuration builds the static portfolio at `/` and keeps résumé, research and Plan pages available. The GitHub Pages workflow uses the existing `/is117005-portfolio-research/` base.

```sh
npm ci
npm run build:vercel
```

Serve `docs/.vitepress/dist` from the web root to preview this build. An owned custom domain can be attached under the Vercel project's Domains settings later.

Research snapshot: November 5, 2026. A posting is evidence of an individual vacancy, not evidence of title-wide growth. See the site's Sources page for methodology.
