# Hannah Redmond — online CV

**Live:** https://hmredmond.github.io/cv/

A single-page CV and project portfolio, built to be quick for recruiters to scan, readable by applicant tracking systems, and to print as a clean two-page A4 PDF.

## Stack
- **Next.js** (App Router, TypeScript) with static export, deployed to **GitHub Pages** by GitHub Actions
- **Tailwind CSS v4** with semantic colour tokens; light, dark and system themes via `next-themes`
- **Playwright** end-to-end tests with **axe** accessibility checks, run in CI on every pull request
- AI-assisted workflow: `CLAUDE.md` and `.github/copilot-instructions.md` give Claude Code and GitHub Copilot the project's standards

## Getting started
```bash
npm install
npx playwright install chromium   # first time only
npm run dev                        # http://localhost:3000/cv
```

## Updating the CV
1. Edit `src/content/cv.ts`.
2. `npm run check` — lint, type-check, build and run the Playwright suite.
3. `npm run pdf` — regenerate the downloadable PDF from the print styles.
   `npm run screenshots` — refresh the side-project screenshots (or `npm run screenshots -- probly` for one).
4. Commit and push to `master`; the workflow tests and deploys.

## What the tests cover
Content order and current role · PDF download · portfolio images · axe (WCAG 2.2 AA) in light and dark on every page · skip link and keyboard theme switching · 320px layout with no horizontal scroll · theme persistence · print fits two A4 pages · title, description, canonical and JSON-LD.

## One-time GitHub setup
Repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.
