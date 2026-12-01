// Portfolio content: featured work, side projects. Earlier screenshot work is in ./projects.ts.
// Keep claims to what you did and can talk through in interview.

export type Link = { label: string; href: string };

export type FeaturedProject = {
  slug: string;
  title: string;
  company: string;
  period: string;
  role: string;
  summary: string;
  contributions: string[];
  tech: string[];
  links: Link[];
  /** Decorative cover artwork drawn in code (no screenshots of private products). */
  cover: "saleshub" | "iqlive" | "kitbag";
  /** Optional screenshot in public/assets/images/, used instead of the drawn cover. */
  image?: { src: string; alt: string; width: number; height: number };
};

export type SideProject = {
  slug: string;
  title: string;
  summary: string;
  tech: string[];
  links: Link[];
  /** Screenshot in public/assets/images/side-projects/ — create with `npm run screenshots`. */
  screenshot?: string;
};

export const featured: FeaturedProject[] = [
  {
    slug: "sales-hub",
    title: "Sales Hub",
    company: "Keyloop",
    period: "2025 – present",
    role: "Senior Software Engineer",
    summary:
      "Keyloop's new automotive sales platform: one connected workflow for dealership sales teams, from lead capture through desking, trade-in and finance to a signed contract.",
    contributions: [
      "Front end focused, full-stack development of new Sales Hub features.",
      "QA responsibility for the team's work, including Playwright end-to-end tests alongside unit tests.",
      "Reusable Claude skills and GitHub Actions checks that take repetitive work off developers and keep quality consistent.",
    ],
    tech: ["React", "TypeScript", "Playwright", "GitHub Actions", "Claude Code", "GitHub Copilot"],
    links: [{ label: "Sales Hub product page", href: "https://keyloop.com/sales-hub-request-demo" }],
    cover: "saleshub",
  },
  {
    slug: "iq-live",
    title: "IQ Live",
    company: "StatsBomb (Hudl)",
    period: "2021 – 2025",
    role: "Principal Front End Engineer",
    summary:
      "StatsBomb's matchday analytics platform: live football data, including live xG, turned into customisable dashboards and visualisations for clubs, analysts and media during the game.",
    contributions: [
      "Led front end development of IQ Live and its internal support tooling.",
      "Built real-time visualisations of live match data for pitch-side analysis.",
      "Built the UI on the shared Kitbag component library so it stayed consistent with the rest of the product suite.",
    ],
    tech: ["React", "TypeScript", "Data visualisation", "Tailwind CSS", "Styled Components", "AWS Amplify"],
    links: [{ label: "IQ Live product page", href: "https://statsbomb.com/what-we-do/iq-live" }],
    cover: "iqlive",
  },
  {
    slug: "kitbag",
    title: "Kitbag design system",
    company: "StatsBomb",
    period: "2021 – 2024",
    role: "Founder and lead",
    summary:
      "StatsBomb's internal design system: a shared React component library and documentation that every product team built on.",
    contributions: [
      "Founded the Kitbag team and set its design-system-led approach to UI development.",
      "Built shared, accessible React components documented with examples in Storybook.",
      "Gave developers one set of components and standards, so they could move between product teams and ship consistent UI faster.",
    ],
    tech: ["React", "TypeScript", "Storybook", "Tailwind CSS", "Styled Components", "Turborepo", "Rollup"],
    links: [],
    cover: "kitbag",
  },
];

export const sideProjects: SideProject[] = [
  {
    slug: "polar-is",
    title: "polar.is",
    summary:
      "An unofficial companion for Polar fitness watches. Connect a Polar Flow account to get one daily readiness view of HRV, sleep and training load with a suggested action, unlimited trends, zone balance, and a coach dashboard with shareable readiness links. No trackers, and one click deletes all your data.",
    tech: ["Polar Flow integration", "Data visualisation", "Encrypted sessions", "English & US English", "Cloudflare Workers"],
    links: [{ label: "Open polar.is", href: "https://polaris-next.hmr0001.workers.dev/en-us" }],
    screenshot: "/assets/images/side-projects/polar-is.jpg",
  },
  {
    slug: "review-radar",
    title: "ReviewRadar",
    summary:
      "A free, open-source GitHub pull request dashboard. Scores every PR's complexity from 0 to 100, pulls PRs from many repos into one list, flags what needs your review and what's blocked, and plots complexity, age, size and status on a radar chart, with live refresh, notifications and team reports.",
    tech: ["GitHub API", "Data visualisation", "Cloudflare Workers", "DOMPurify", "English & French"],
    links: [{ label: "Open ReviewRadar", href: "https://review-radar.pages.dev/en" }],
    screenshot: "/assets/images/side-projects/review-radar.jpg",
  },
  {
    slug: "probly",
    title: "prob.ly",
    summary:
      "Load, compare and question historical daily stock prices. Chart up to eight tickers over 3 months to 10 years, then ask plain-English questions about the data — drawdowns, best days, correlation — using your own AI provider and keys, kept in the browser. Includes a watchlist, breakout scanner, alerts and data download.",
    tech: ["AI (bring your own key)", "Market data APIs", "Data visualisation", "Cloudflare Workers"],
    links: [{ label: "Open prob.ly", href: "https://probly.hmr0001.workers.dev/" }],
    screenshot: "/assets/images/side-projects/probly.jpg",
  },
  {
    slug: "calcthemarket",
    title: "calcthemarket",
    summary:
      "Free, no-sign-up stock market calculators that run in the browser: break-even with a live chart and milestones, position sizing, risk/reward and stop loss, profit and loss with commission, a DCA simulator, annualised returns, dividend yield, portfolio allocation and brokerage fee impact, with a live price ticker.",
    tech: ["Financial calculators", "Data visualisation", "Live market data", "SEO", "Cloudflare Pages"],
    links: [{ label: "Open calcthemarket", href: "https://calcthemarket.pages.dev/en/" }],
    screenshot: "/assets/images/side-projects/calcthemarket.jpg",
  },
  {
    slug: "i18n-reviewer",
    title: "i18n Reviewer",
    summary:
      "Review translation files side by side. Load a base and a target language as JSON (drag and drop, or straight from GitHub), see missing and changed keys at a glance, compare with AI-suggested translations, verify or edit each one, then export. Warns when a file isn't UTF-8.",
    tech: ["Internationalisation", "GitHub API", "AI-assisted translation", "Cloudflare Pages"],
    links: [{ label: "Open i18n Reviewer", href: "https://i18n-reviewer.pages.dev/" }],
    screenshot: "/assets/images/side-projects/i18n-reviewer.jpg",
  },
  {
    slug: "little-keys",
    title: "Little Keys",
    summary:
      "Piano lessons for children aged 4 and up: 24 ten-minute weekly lessons with colour-coded notes, falling-note practice and sheet music that gradually loses its colour hints. Listens to a real piano through the microphone, records and plays back, and responds to voice commands. No account needed.",
    tech: ["Microphone note detection", "Voice commands", "Touch & keyboard input", "English & French", "Cloudflare Pages"],
    links: [{ label: "Open Little Keys", href: "https://little-keys-d2a.pages.dev/" }],
    screenshot: "/assets/images/side-projects/little-keys.jpg",
  },
  {
    slug: "spell-stars",
    title: "Spell Stars",
    summary:
      "Free weekly spelling practice for UK primary schools, Reception to Year 6: word lists, quizzes, word searches, crosswords, dictation and phonics games matched to the National Curriculum.",
    tech: ["Educational games", "UK National Curriculum", "Cloudflare Pages"],
    links: [{ label: "Open Spell Stars", href: "https://spell-stars.pages.dev/" }],
    screenshot: "/assets/images/side-projects/spell-stars.jpg",
  },
  {
    slug: "breeze",
    title: "Breeze",
    summary:
      "A holiday planner for parents: fit camps, clubs and downtime for the school holidays together in one place, whatever the weather.",
    tech: ["Responsive web app", "Internationalised routes", "Cloudflare Pages"],
    links: [{ label: "Open Breeze", href: "https://breeze-planner.pages.dev/en" }],
    screenshot: "/assets/images/side-projects/breeze.jpg",
  },
  {
    slug: "cv-site",
    title: "This CV site",
    summary:
      "A one-page CV and portfolio built to read well for recruiters and applicant tracking systems, and to print as a two-page A4 PDF. CI runs Playwright and axe on every pull request, and CLAUDE.md and Copilot instructions keep AI-assisted changes to the same standards.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Playwright", "axe", "GitHub Actions"],
    links: [
      { label: "Source on GitHub", href: "https://github.com/hmredmond/cv" },
      { label: "Live site", href: "https://hmredmond.github.io/cv/" },
    ],
    screenshot: "/assets/images/side-projects/cv-site.jpg",
  },
];
