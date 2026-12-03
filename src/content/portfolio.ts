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

export type HomeLabProject = {
  slug: string;
  title: string;
  summary: string;
  highlights: string[];
  tech: string[];
  /** Screenshot in public/assets/images/home-lab/ (taken from a local run with demo data). */
  screenshot?: string;
  status?: string;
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
    slug: "spell-stars",
    title: "Spell Stars",
    summary:
      "Free weekly spelling practice for UK primary schools, Reception to Year 6: word lists, quizzes, word searches, crosswords, dictation and phonics games matched to the National Curriculum.",
    tech: ["Educational games", "UK National Curriculum", "Cloudflare Pages"],
    links: [{ label: "Open Spell Stars", href: "https://spell-stars.thebuddinglearner.com/" }],
    screenshot: "/assets/images/side-projects/spell-stars.jpg",
  },
  {
    slug: "your-party-invite",
    title: "Your Party Invite",
    summary:
      "Online invites for children's parties that do the chasing for you. Each party gets its own web address and each guest a personal link to RSVP in one tap, with no app or account. Organisers track replies, get email or WhatsApp alerts, and print 5×7 cards with a QR code for each guest. Party details are encrypted with the organiser's passphrase and deleted the day after the party.",
    tech: ["Per-party subdomains", "Passphrase encryption", "Email sign-in codes", "QR codes & PDF export", "WhatsApp & email alerts"],
    links: [{ label: "Open Your Party Invite", href: "https://yourpartyinvite.com/" }],
    screenshot: "/assets/images/side-projects/your-party-invite.jpg",
  },
  {
    slug: "review-radar",
    title: "ReviewRadar",
    summary:
      "A free, open-source GitHub pull request dashboard. Scores every PR's complexity from 0 to 100, pulls PRs from many repos into one list, flags what needs your review and what's blocked, and plots complexity, age, size and status on a radar chart, with live refresh, notifications and team reports.",
    tech: ["GitHub API", "Data visualisation", "Cloudflare Workers", "DOMPurify", "English & French"],
    links: [{ label: "Open ReviewRadar", href: "https://review-radar.toolsfortechies.dev/" }],
    screenshot: "/assets/images/side-projects/review-radar.jpg",
  },
  {
    slug: "little-keys",
    title: "Little Keys",
    summary:
      "Piano lessons for children aged 4 and up: 24 ten-minute weekly lessons with colour-coded notes, falling-note practice and sheet music that gradually loses its colour hints. Listens to a real piano through the microphone, records and plays back, and responds to voice commands. No account needed.",
    tech: ["Microphone note detection", "Voice commands", "Touch & keyboard input", "English & French", "Cloudflare Pages"],
    links: [{ label: "Open Little Keys", href: "https://little-keys.thebuddinglearner.com/" }],
    screenshot: "/assets/images/side-projects/little-keys.jpg",
  },
  {
    slug: "polar-is",
    title: "polar.is",
    summary:
      "An unofficial companion for Polar fitness watches. Connect a Polar Flow account to get one daily readiness view of HRV, sleep and training load with a suggested action, unlimited trends, zone balance, and a coach dashboard with shareable readiness links. No trackers, and one click deletes all your data.",
    tech: ["Polar Flow integration", "Data visualisation", "Encrypted sessions", "English & US English", "Cloudflare Workers"],
    links: [{ label: "Open polar.is", href: "https://polaris.hannahredmond.co.uk/" }],
    screenshot: "/assets/images/side-projects/polar-is.jpg",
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
    slug: "covered",
    title: "Covered",
    summary:
      "A parents' planner for every school holiday, whatever the weather: organise camps, clubs, childcare and calm days in one place, so the whole break is covered.",
    tech: ["Responsive web app", "UK English", "Cloudflare"],
    links: [{ label: "Open Covered", href: "https://covered.hannahredmond.co.uk/" }],
    screenshot: "/assets/images/side-projects/covered.jpg",
  },
];

// Self-hosted apps on Raspberry Pis at home. Not public, so screenshots use demo data.
export const homeLab: HomeLabProject[] = [
  {
    slug: "audiobook-shelf",
    title: "Audiobook Shelf",
    summary:
      "A touch-friendly audiobook shelf and player for the family, served from a Raspberry Pi 2B and played from any phone, tablet or laptop.",
    highlights: [
      "Per-book resume that syncs across devices, an \"Up next\" queue and a \"Continue listening\" row",
      "Streams straight off a USB drive or NAS with HTTP Range requests, so seeking never loads a whole file",
      "Installable PWA with lock-screen controls, Chromecast and AirPlay, plus podcasts",
      "Plain Python with no build step, chosen so it runs reliably on a 32-bit ARMv7 Pi",
    ],
    tech: ["Python", "Flask", "Waitress", "Vanilla JS", "PWA", "Media Session API", "Google Cast", "systemd", "Raspberry Pi 2B"],
    screenshot: "/assets/images/home-lab/audiobook-shelf.jpg",
  },
  {
    slug: "video-shelf",
    title: "Video Shelf",
    summary:
      "The video sibling of the audiobook shelf: a poster shelf of films and series on the same Pi, watched from a phone, laptop or TV browser.",
    highlights: [
      "Resume that syncs across devices, multi-part titles with auto-play-next, and subtitles (.srt converted to WebVTT on the fly)",
      "Cast or AirPlay to the TV, and an installable PWA that keeps the screen awake while playing",
      "On-demand \"Convert for browsers\" with ffmpeg: a quick remux for H.264 MKVs, or a low-priority re-encode with progress and cancel",
      "Never converts automatically, because a Pi 2B can't cope with it",
    ],
    tech: ["Python", "Flask", "Waitress", "Vanilla JS", "ffmpeg", "WebVTT", "PWA", "AirPlay & Google Cast", "systemd"],
    screenshot: "/assets/images/home-lab/video-shelf.jpg",
  },
  {
    slug: "home-storage",
    title: "Home Storage",
    summary:
      "A self-hosted file manager for the family's photos, videos and documents: drag files or whole folders in from any device on the home network, with no cloud account needed.",
    highlights: [
      "Browse, rename, delete, and download files or zipped folders with live progress",
      "Finds duplicate files and whole duplicate folders by comparing content, not names",
      "Pulls photos and files in from Google Drive and Google Photos across several Google accounts",
      "A network page that lists devices on the home network from the ARP table, with an nmap scan on demand",
    ],
    tech: ["Python", "Flask", "Vanilla JS", "Google Drive API", "Google Photos Picker API", "OAuth 2.0", "Pillow", "nmap", "systemd"],
    screenshot: "/assets/images/home-lab/home-storage.jpg",
  },
  {
    slug: "ecowater-dashboard",
    title: "EcoWater Dashboard",
    summary:
      "Tracks our water softener and household water use: a scheduled logger pulls readings from EcoWater's cloud every 15 minutes, and a dashboard shows salt level, usage, flow and alerts.",
    highlights: [
      "Hourly usage for any day, compared with the same day last week and the all-time average",
      "Salt level, flow rate and weekly usage trends, plus 7/14/30-day comparisons",
      "Logger and dashboard are decoupled: readings go to weekly CSV files, so the page stays fast and read-only",
      "Hand-drawn SVG charts with \"View data\" tables, and a gallons or litres setting",
    ],
    tech: ["Python", "Flask", "Waitress", "ecowater-softener API", "cron", "CSV", "SVG charts", "systemd"],
    screenshot: "/assets/images/home-lab/ecowater-dashboard.jpg",
  },
  {
    slug: "stream-monitor",
    title: "Stream Monitor",
    summary: "Monitors the water level of a nearby stream from a Raspberry Pi.",
    highlights: [],
    tech: ["Raspberry Pi"],
    status: "In progress",
  },
];
