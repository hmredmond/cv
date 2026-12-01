This repo is Hannah Redmond's CV: Next.js App Router + TypeScript + Tailwind v4, static export to GitHub Pages under `/cv`.

- Content lives in `src/content/cv.ts`; components should read from it rather than hard-code text.
- Use semantic HTML and Tailwind tokens (`bg-background`, `text-foreground`, `text-muted`, `border-border`, `text-accent`) — no raw hex values in components.
- Every change must keep `npm run check` green: ESLint, `tsc`, build, and the Playwright + axe tests in `tests/`.
- Keep the print layout to two A4 pages and both themes WCAG 2.2 AA.
- Don't add server-only Next.js features; the site is a static export.
