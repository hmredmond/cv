// All CV content lives here. Edit this file to update the site and the printed PDF.
// Bullet style: what you shipped + scope + outcome. Only use numbers you can defend in interview.

export const site = {
  name: "Hannah Redmond",
  role: "Senior Software Engineer · Front End",
  location: "Cheltenham, UK",
  url: "https://hmredmond.github.io",
  basePath: "/cv",
  email: "hmredmond@hotmail.com",
  linkedin: "hannah-redmond-4511251",
  github: "hmredmond",
  pdf: "/assets/files/hannah_redmond_fed_cv.pdf",
  description:
    "Senior software engineer specialising in front end: accessible React and TypeScript UI, design systems, Playwright testing and AI-assisted developer tooling. 20+ years' experience.",
};

export const summary =
  "Senior software engineer specialising in front end, with over 20 years in commercial software and web development, building product UI in React and TypeScript. I care about quality at scale: accessible, well-tested interfaces, and the shared foundations behind them — design systems, front end standards, test automation and CI workflows. I'm especially interested in developer tooling, and I use Claude and GitHub Copilot, and build reusable AI skills, to take repetitive work off developers' plates and make good practice the default. I've led and mentored front end teams along the way.";

export const highlights = [
  {
    title: "AI & developer productivity",
    text: "Claude Code and GitHub Copilot day to day; reusable AI skills that automate repetitive engineering tasks.",
  },
  {
    title: "Testing & quality",
    text: "Playwright end-to-end, Jest and React Testing Library, automated accessibility checks in CI.",
  },
  {
    title: "Design systems & accessibility",
    text: "Founded StatsBomb's \"Kitbag\" component library; WCAG-focused UI since 2013.",
  },
  {
    title: "Leadership",
    text: "Line-managed six developers and set front end standards across every product team.",
  },
];

export type Role = {
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  summary?: string;
  bullets: string[];
  stack: string[];
};

export const roles: Role[] = [
  {
    role: "Senior Software Engineer",
    company: "Keyloop",
    location: "Remote (part-time, 4 days a week)",
    start: "Apr 2025",
    end: "Present",
    summary:
      "Front end focused full-stack engineer with QA responsibilities, building Sales Hub — Keyloop's new platform that takes dealership sales teams from lead capture to signed contract in one connected workflow.",
    bullets: [
      "Lead on the front end while working across the full stack to deliver features end to end.",
      "Share responsibility for QA: write and maintain Playwright end-to-end and unit tests, so regressions are caught before release rather than by users.",
      "Use Claude Code and GitHub Copilot daily, and develop reusable Claude skills that automate repetitive developer work — ticket-to-PR set-up, PR descriptions, code review, and before/after UI screenshots.",
      "Improve GitHub Actions workflows so linting, testing and accessibility checks run consistently on every change.",
      "Encode design-system and coding standards into shared tooling and AI skills, so consistent, high-quality UI is the easy path for every developer.",
    ],
    stack: ["React", "TypeScript", "Playwright", "GitHub Actions", "Claude Code", "GitHub Copilot"],
  },
  {
    role: "Senior Software Engineer",
    company: "Hudl",
    location: "Remote",
    start: "Dec 2024",
    end: "Mar 2025",
    summary:
      "Joined Hudl when it acquired StatsBomb, continuing front end work on StatsBomb products.",
    bullets: [],
    stack: [],
  },
  {
    role: "Principal Front End Engineer",
    company: "StatsBomb",
    location: "Remote (part-time, 3 days a week)",
    start: "Jan 2021",
    end: "Nov 2024",
    summary:
      "Principal front end engineer at a football data and analytics company (acquired by Hudl), overseeing front end development across all products.",
    bullets: [
      "Led front end development of IQ Live, StatsBomb's matchday analytics platform visualising live football data for pitch-side analysis, plus its internal support tooling.",
      "Founded the \"Kitbag\" design system team and built a shared React component library, documented in Storybook, so every product shipped a consistent UI faster.",
      "Set front end standards across all product teams, letting developers move between projects without relearning conventions.",
      "Line-managed and mentored six front end developers, and built a close working relationship with the engineering team in Cairo.",
      "Owned front end hosting on AWS Amplify and S3, from development and test environments through to production.",
      "Evaluated and used a wide range of build and workflow tooling — Vite, Turborepo, Bun, Rollup, Webpack and GitHub Actions — to choose the right set-up for each project.",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Styled Components", "Storybook", "AWS Amplify", "Vite", "Turborepo"],
  },
  {
    role: "Senior Front End Engineer",
    company: "Velo Payments",
    location: "Remote",
    start: "Aug 2018",
    end: "Jan 2021",
    summary: "Senior engineer on a suite of React payment applications for a cross-border payouts platform.",
    bullets: [
      "Built and maintained payment applications in React, working in cross-functional teams on three-week agile sprints.",
      "Designed and built a UI that turns raw blockchain data into navigable, readable views.",
      "Applied a design-system approach so components were shared and consistent across products.",
      "Maintained thorough unit test coverage on every project with Jest and React Testing Library.",
    ],
    stack: ["React", "JavaScript", "Sass", "Jest", "React Testing Library", "Storybook", "Docker"],
  },
  {
    role: "Lead Front End Developer",
    company: "BAE Systems Applied Intelligence",
    location: "Gloucester",
    start: "Jan 2013",
    end: "Aug 2018",
    summary:
      "Front end lead in the Digital Media UX and design team, delivering for finance, transport and government clients.",
    bullets: [
      "Delivered UI for a bespoke chat application, process-flow management tools, and customer-facing government websites and mobile apps — including NCSC's Cyber Essentials and CyberFirst sites.",
      "Wrote the team's front end development standards and mentored junior developers.",
      "Authored an internal white paper on responsive versus desktop-first development for a telecoms client.",
      "Built proof-of-concept apps at internal and client hackathons, including virtual reality prototypes.",
    ],
    stack: ["HTML", "CSS", "Sass", "JavaScript", "AngularJS", "React", "PHP", "Jekyll"],
  },
  {
    role: "Senior Software Engineer",
    company: "Symantec",
    location: "Gloucester",
    start: "Feb 2009",
    end: "Jan 2013",
    summary:
      "Lead web developer for the Symantec.cloud corporate site, working with the global marketing team and a distributed team in Poland.",
    bullets: [
      "Led full-stack development of SymantecCloud.com, including a bespoke C# content management system, database and APIs.",
      "Built the client-facing management console for Symantec.cloud services (CMES).",
      "Led the migration from MessageLabs.com to SymantecCloud.com, recognised with a \"Standing Ovation\" award.",
    ],
    stack: ["C#", "JavaScript", "jQuery", "CSS", "SQL Server", "SEO"],
  },
];

export const earlier = [
  {
    role: "Software Engineer",
    company: "N4 Solutions, Cirencester",
    dates: "2007 – 2009",
    note: "C#/.NET and front end work on mortgage software for Nationwide, Barclays and HSBC, and a bill-comparison website.",
  },
  {
    role: "Analyst Programmer",
    company: "MessageLabs, Gloucester",
    dates: "2004 – 2007",
    note: "Business-facing web applications and web services in C#, VB.NET and SQL Server.",
  },
  {
    role: "Applications Developer / Programmer",
    company: "Web & IT Services and MSA Focus, Cardiff",
    dates: "2002 – 2004",
    note: "Customer-facing ERP portals and web applications in ASP and VB.",
  },
];

export const skills = [
  { group: "Core", items: ["TypeScript", "JavaScript", "React", "Next.js", "HTML", "CSS", "Sass"] },
  { group: "Testing & quality", items: ["Playwright", "Jest", "React Testing Library", "axe accessibility testing", "Code review"] },
  { group: "AI & productivity", items: ["Claude Code", "GitHub Copilot", "Building Claude skills and agent workflows", "Prompting for code generation and review", "Automating repetitive developer tasks"] },
  { group: "Workflows & tooling", items: ["GitHub Actions CI/CD", "Git", "Vite", "Turborepo", "Webpack", "Rollup", "Bun"] },
  { group: "UI & design systems", items: ["Component libraries", "Storybook", "Tailwind CSS", "Styled Components", "Responsive design", "Data visualisation"] },
  { group: "Accessibility", items: ["WCAG 2.2 AA", "Semantic HTML", "Keyboard and screen reader support"] },
  { group: "Platform", items: ["AWS Amplify", "AWS S3", "GitHub Pages", "Docker", "Node.js"] },
  { group: "Leadership", items: ["Line management", "Mentoring", "Front end standards", "Cross-team and international collaboration", "Agile delivery"] },
  { group: "Earlier experience", items: ["AngularJS", "jQuery", "PHP", "C#", ".NET", "SQL Server"] },
];

export const education = [
  { degree: "MSc Computer Science", place: "Cardiff University (University of Wales)", dates: "2000 – 2001" },
  { degree: "PGCE (Postgraduate Certificate in Education)", place: "University of Exeter", dates: "1999 – 2000" },
  { degree: "BSc Geography", place: "University of Exeter", dates: "1996 – 1999" },
];

export const awards = [
  { title: "Business Leader Award, BAE Systems", date: "2016", text: "Innovating for success — UI for an offline handheld document reader application." },
  { title: "Kevin McCloud Award for Design, BAE Systems", date: "2015", text: "Recognition for work on the CESG government website." },
  { title: "Top Talent scheme, Symantec", date: "2012", text: "Selected for Symantec's high-achiever programme." },
  { title: "Outstanding Customer Experience Award, Symantec", date: "2012", text: "Q2 award for work with the marketing team on the Symantec.cloud website." },
  { title: "Standing Ovation Award, Symantec", date: "2011", text: "For leading the move from MessageLabs.com to SymantecCloud.com." },
];

export const other = [
  { label: "Languages", text: "English (native), French (advanced conversational, actively learning)" },
  { label: "Certificates", text: "LTA Level 2 Tennis Coach · Emergency First Aid at Work · Full UK driving licence" },
  { label: "Outside work", text: "Tennis (former David Lloyd Gloucestershire team captain), cycling, running, sailing, climbing, growing veg and reading." },
];
