# Hannah Redmond — CV site

Next.js (App Router, TypeScript) + Tailwind CSS v4, statically exported to GitHub Pages at `/cv`.

## Where things live
- **All CV content**: `src/content/cv.ts` (roles, skills, education, awards). Portfolio: `src/content/projects.ts`.
- Pages: `src/app/page.tsx` (CV), `src/app/projects/page.tsx`, `src/app/not-found.tsx`.
- Theme tokens and print styles: `src/app/globals.css`. Theme switch: `src/components/theme-toggle.tsx` (next-themes).
- Tests: `tests/cv.spec.ts` (Playwright + axe). CI/deploy: `.github/workflows/ci.yml`.

## Commands
- `npm run dev` — local dev at http://localhost:3000/cv
- `npm run check` — lint, type-check, build and Playwright tests (run before every commit)
- `npm run pdf` — after a build, regenerate `public/assets/files/hannah_redmond_fed_cv.pdf` from the print styles
- `npm run screenshots` — capture side-project screenshots into `public/assets/images/side-projects/` (run on a machine with normal internet access; add `-- <slug>` for one)

## Rules
- CV bullets: action + scope + outcome. Never invent metrics, employers, dates or technologies.
- The printed CV must stay at two A4 pages (a test enforces this) — cut words, don't shrink type below 10pt.
- WCAG 2.2 AA in light and dark themes; axe must report zero violations.
- Keep it a static export: no server features (cookies, rewrites, server actions, default image optimisation).
- Prefer server components; add `"use client"` only for interactivity.
- After changing content, run `npm run build && npm run pdf` so the download matches the page.
