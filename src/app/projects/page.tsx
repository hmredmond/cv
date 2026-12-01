import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { site } from "@/content/cv";
import { featured, homeLab, sideProjects, type Link as ProjectLink } from "@/content/portfolio";
import { projects as earlier } from "@/content/projects";
import { ProjectCover } from "@/components/project-covers";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Hannah Redmond's portfolio: Keyloop Sales Hub, StatsBomb IQ Live and Kitbag, plus side projects, self-hosted Raspberry Pi apps and earlier work for NCSC and BAE.",
  alternates: { canonical: `${site.basePath}/projects/` },
};

const shot = (img: string) => `${site.basePath}/assets/images/screenshots/${img}`;
const thumb = (img: string) => `${site.basePath}/assets/images/thumbs/${img.replace(/\.\w+$/, ".webp")}`;

// Only show screenshots that exist (run `npm run screenshots` to create them).
const hasFile = (publicPath?: string) => !!publicPath && existsSync(join(process.cwd(), "public", publicPath));

const sections = [
  { id: "featured", label: "Featured work" },
  { id: "side-projects", label: "Side projects" },
  { id: "home-lab", label: "Home lab" },
  { id: "earlier", label: "Earlier work" },
];

function Tags({ items, label = "Technologies" }: { items: string[]; label?: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-border px-2.5 py-0.5 text-[0.82rem] text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

function Links({ links }: { links: ProjectLink[] }) {
  if (!links.length) return null;
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1">
      {links.map((l) => (
        <li key={l.href}>
          <a href={l.href} className="inline-flex min-h-11 items-center gap-1 font-medium">
            {l.label}
            <span aria-hidden="true">→</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Portfolio() {
  const sides = sideProjects.filter((p) => p.summary.trim());

  return (
    <>
      <header>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent">Portfolio</p>
        <h1 className="font-serif text-[clamp(2.2rem,6vw,3.2rem)] leading-[1.08] font-semibold tracking-[-0.01em]">
          Products I&apos;ve built and the tools behind them
        </h1>
        <p className="mt-4 max-w-[44rem] font-serif text-[1.15rem] leading-[1.55]">
          From live football analytics to dealership sales software: the products I&apos;ve worked on, the design systems
          that hold them together, and things I build for fun.
        </p>
        <nav aria-label="On this page" className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-border bg-surface px-4 text-[0.95rem] font-medium text-foreground no-underline hover:border-accent hover:text-accent"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* ---------- Featured ---------- */}
      <section aria-labelledby="featured-title" className="mt-14">
        <div className="mb-6 scroll-mt-6" id="featured">
          <h2 id="featured-title" className="section-title !mb-0">Featured work</h2>
        </div>
        <ul className="grid gap-8">
          {featured.map((p) => (
            <li key={p.slug}>
              <article
                aria-labelledby={`${p.slug}-title`}
                className="grid gap-6 rounded-2xl border border-border bg-surface p-3 sm:p-4"
              >
                <div>
                  {p.image ? (
                    <Image
                      src={`${site.basePath}${p.image.src}`}
                      alt={p.image.alt}
                      width={p.image.width}
                      height={p.image.height}
                      className="aspect-[4/3] w-full rounded-xl border border-border object-cover object-top sm:aspect-[16/7]"
                    />
                  ) : (
                    <ProjectCover cover={p.cover} />
                  )}
                </div>
                <div className="flex flex-col gap-4 px-2 pb-3 sm:px-4">
                  <div>
                    <p className="text-sm font-semibold text-accent">
                      {p.company} <span aria-hidden="true">·</span> <span className="font-normal text-muted">{p.period}</span>
                    </p>
                    <h3 id={`${p.slug}-title`} className="mt-1 font-serif text-[1.75rem] leading-tight font-semibold">
                      {p.title}
                    </h3>
                    <p className="mt-0.5 text-[0.95rem] text-muted">{p.role}</p>
                  </div>
                  <p>{p.summary}</p>
                  <div>
                    <h4 className="text-sm font-semibold">What I did</h4>
                    <ul className="role-bullets mt-1.5 list-disc pl-5">
                      {p.contributions.map((c) => (
                        <li key={c} className="my-1 pl-1">
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Tags items={p.tech} />
                  <Links links={p.links} />
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Side projects ---------- */}
      <section aria-labelledby="side-title" className="mt-16">
        <div className="mb-6 scroll-mt-6" id="side-projects">
          <h2 id="side-title" className="section-title !mb-2">Side projects</h2>
          <p className="max-w-[44rem] text-muted">Things I build outside work — for my family, my training, investing and my own developer workflow — to try out new tools and ideas.</p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {sides.map((p) => (
            <li key={p.title}>
              <article
                aria-labelledby={`side-${p.slug}`}
                className="flex h-full flex-col gap-3 rounded-2xl border border-border bg-surface p-3 pb-5"
              >
                {hasFile(p.screenshot) && (
                  <Image
                    src={`${site.basePath}${p.screenshot}`}
                    alt={`${p.title} home page`}
                    width={1280}
                    height={800}
                    loading="lazy"
                    sizes="(min-width: 640px) 24rem, 100vw"
                    className="aspect-[16/10] h-auto w-full rounded-xl border border-border object-cover object-top"
                  />
                )}
                <div className="flex flex-1 flex-col gap-3 px-2">
                  <h3 id={`side-${p.slug}`} className="text-lg font-semibold">
                    {p.title}
                  </h3>
                  <p className="text-[0.95rem]">{p.summary}</p>
                  <div className="mt-auto flex flex-col gap-2 pt-1">
                    <Tags items={p.tech} />
                    <Links links={p.links} />
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Home lab ---------- */}
      <section aria-labelledby="home-lab-title" className="mt-16">
        <div className="mb-6 scroll-mt-6" id="home-lab">
          <h2 id="home-lab-title" className="section-title !mb-2">Home lab</h2>
          <p className="max-w-[44rem] text-muted">
            I own and run my own software at home on Raspberry Pis. Our photos, films, audiobooks and household data stay
            on our own hardware, and I can still reach and play them from anywhere over a private Tailscale network. These
            apps aren&apos;t public, so the screenshots use demo content.
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {homeLab.map((p) => (
            <li key={p.slug}>
              <article
                aria-labelledby={`lab-${p.slug}`}
                className="flex h-full flex-col gap-3 rounded-2xl border border-border bg-surface p-3 pb-5"
              >
                {hasFile(p.screenshot) && (
                  <Image
                    src={`${site.basePath}${p.screenshot}`}
                    alt={`${p.title} running with demo content`}
                    width={1280}
                    height={800}
                    loading="lazy"
                    sizes="(min-width: 640px) 24rem, 100vw"
                    className="aspect-[16/10] h-auto w-full rounded-xl border border-border object-cover object-top"
                  />
                )}
                <div className="flex flex-1 flex-col gap-3 px-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 id={`lab-${p.slug}`} className="text-lg font-semibold">
                      {p.title}
                    </h3>
                    <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[0.8rem] font-medium text-accent">
                      {p.status ?? "Self-hosted"}
                    </span>
                  </div>
                  <p className="text-[0.95rem]">{p.summary}</p>
                  {p.highlights.length > 0 && (
                    <ul className="role-bullets list-disc pl-5 text-[0.92rem]">
                      {p.highlights.map((h) => (
                        <li key={h} className="my-1 pl-1">
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-auto pt-1">
                    <Tags items={p.tech} />
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Earlier work ---------- */}
      <section aria-labelledby="earlier-title" className="mt-16">
        <div className="mb-6 scroll-mt-6" id="earlier">
          <h2 id="earlier-title" className="section-title !mb-2">Earlier work</h2>
          <p className="max-w-[44rem] text-muted">
            Projects from Velo Payments, BAE Systems and Symantec. Some aren&apos;t publicly available, so screenshots show the
            kind of applications built rather than live sites. Select a screenshot to see it full size.
          </p>
        </div>
        <ul className="grid gap-10">
          {earlier.map((p) => (
            <li key={p.title} className="border-t border-border pt-6 first:border-t-0 first:pt-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-lg font-semibold">{p.link ? <a href={p.link}>{p.title}</a> : p.title}</h3>
                {p.duration && <p className="text-[0.9rem] text-muted">{p.duration}</p>}
              </div>
              {p.tagline && <p className="mt-1 text-[0.95rem]">{p.tagline}</p>}
              {p.screenshots.length > 0 && (
                <div className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(min(100%,11rem),1fr))] gap-3">
                  {p.screenshots.map((s) => (
                    <figure key={s.img}>
                      <a
                        href={shot(s.img)}
                        className="block overflow-hidden rounded-lg border border-border bg-surface transition-transform hover:-translate-y-0.5"
                      >
                        <Image
                          src={thumb(s.img)}
                          alt={`${p.title}: ${s.desc} (opens full-size image)`}
                          width={640}
                          height={480}
                          loading="lazy"
                          className="block aspect-[4/3] h-auto w-full object-cover object-top"
                        />
                      </a>
                      <figcaption className="mt-1 text-[0.8rem] leading-snug text-muted">{s.desc}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
              {p.technologies.length > 0 && (
                <div className="mt-3">
                  <Tags items={p.technologies} />
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
