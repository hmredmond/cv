import type { Metadata } from "next";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/json-ld";
import { awards, earlier, education, highlights, other, roles, site, skills, summary } from "@/content/cv";

export const metadata: Metadata = {
  alternates: { canonical: `${site.basePath}/` },
};

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-12 print:mt-3">
      <h2 id={id} className="section-title print:mb-1.5 print:text-accent">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Rows({ rows }: { rows: { label: string; text: string }[] }) {
  return (
    <dl>
      {rows.map((r) => (
        <div
          key={r.label}
          className="row grid grid-cols-[11rem_1fr] gap-x-6 gap-y-1 border-t border-border py-3 first:border-t-0 first:pt-0 max-sm:grid-cols-1 print:grid-cols-[9.5rem_1fr] print:py-0.5"
        >
          <dt className="font-semibold">{r.label}</dt>
          <dd>{r.text}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function Home() {
  const current = roles[0];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: `${site.url}${site.basePath}/`,
          mainEntity: {
            "@type": "Person",
            name: site.name,
            jobTitle: current.role,
            description: site.description,
            email: `mailto:${site.email}`,
            address: { "@type": "PostalAddress", addressLocality: "Cheltenham", addressCountry: "GB" },
            worksFor: { "@type": "Organization", name: current.company },
            alumniOf: [
              { "@type": "CollegeOrUniversity", name: "Cardiff University" },
              { "@type": "CollegeOrUniversity", name: "University of Exeter" },
            ],
            knowsAbout: ["React", "TypeScript", "Playwright", "Accessibility", "Design systems", "AI-assisted development"],
            knowsLanguage: ["en", "fr"],
            sameAs: [`https://www.linkedin.com/in/${site.linkedin}`, `https://github.com/${site.github}`],
          },
        }}
      />

      <header>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent print:hidden">Curriculum vitae</p>
        <h1 className="font-serif text-[clamp(2.4rem,7vw,3.6rem)] leading-[1.05] font-semibold tracking-[-0.015em] print:text-[2rem]">
          {site.name}
        </h1>
        <p className="mt-2.5 text-xl font-medium print:mt-0.5 print:text-base">
          {site.role} <span aria-hidden="true">·</span> <span className="font-normal text-muted">{site.location}</span>
        </p>
        <ul
          aria-label="Contact details"
          className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-border pt-5 text-[0.95rem] print:mt-2 print:gap-x-5 print:pt-2"
        >
          <li><a className="inline-block py-1.5 print:py-0" href={`mailto:${site.email}`}>{site.email}</a></li>
          <li><a className="inline-block py-1.5 print:py-0" href={`https://www.linkedin.com/in/${site.linkedin}`}>linkedin.com/in/{site.linkedin}</a></li>
          <li><a className="inline-block py-1.5 print:py-0" href={`https://github.com/${site.github}`}>github.com/{site.github}</a></li>
          <li className="print:hidden">
            <a
              href={`${site.basePath}${site.pdf}`}
              download="Hannah_Redmond_CV_2026.pdf"
              className="inline-block rounded-full border border-accent px-3.5 py-1.5 font-semibold no-underline hover:bg-accent-soft"
            >
              Download PDF<span className="sr-only"> of this CV</span>
            </a>
          </li>
        </ul>
      </header>

      <Section id="profile" title="Profile">
        <p className="max-w-[44rem] print:max-w-none font-serif text-[1.2rem] leading-[1.55] max-sm:text-[1.1rem] print:text-[1.05rem] print:leading-snug">
          {summary}
        </p>
        <ul aria-label="Key strengths" className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))] gap-3 print:hidden">
          {highlights.map((h) => (
            <li key={h.title} className="rounded-[10px] border border-border bg-surface px-4 py-4">
              <span className="block font-semibold text-accent">{h.title}</span>
              <span className="mt-1 block text-[0.95rem] leading-normal text-muted">{h.text}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="experience" title="Experience">
        <ol>
          {roles.map((job) => {
            const isCurrent = job.end === "Present";
            return (
              <li
                key={`${job.company}-${job.start}`}
                className="role relative border-l border-border pb-8 pl-6 last:pb-2 max-sm:pl-4 print:border-0 print:pb-2.5 print:pl-0"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[5px] top-[0.55rem] size-[9px] rounded-full border-2 print:hidden ${
                    isCurrent ? "border-accent bg-accent shadow-[0_0_0_4px_var(--accent-soft)]" : "border-muted bg-background"
                  }`}
                />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                  <h3 className="text-[1.12rem] leading-snug font-semibold print:text-[1.05rem]">
                    {job.role} <span className="font-medium">· {job.company}</span>
                  </h3>
                  <p className="text-[0.92rem] whitespace-nowrap text-muted tabular-nums">
                    {job.start} –{" "}
                    {isCurrent ? (
                      <span className="rounded-full bg-accent-soft px-2 py-px font-semibold text-accent print:p-0 print:font-normal print:text-foreground">
                        Present
                      </span>
                    ) : (
                      job.end
                    )}
                  </p>
                </div>
                <p className="mt-0.5 text-[0.92rem] text-muted">{job.location}</p>
                {job.summary && <p className="mt-2.5 print:mt-0.5">{job.summary}</p>}
                {job.bullets.length > 0 && (
                  <ul className="role-bullets mt-2.5 list-disc pl-5 print:mt-0.5">
                    {job.bullets.map((b) => (
                      <li key={b} className="my-1.5 pl-1 print:my-0.5">
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
                {job.stack.length > 0 && (
                  <p className="mt-3 text-[0.88rem] text-muted print:mt-0.5">
                    <span className="sr-only">Technologies: </span>
                    {job.stack.join(" · ")}
                  </p>
                )}
              </li>
            );
          })}
        </ol>

        <h3 className="mt-8 mb-3 font-semibold print:mt-1 print:mb-1">Earlier career</h3>
        <ul>
          {earlier.map((e) => (
            <li key={e.company} className="row border-t border-border py-2.5 print:py-0.5">
              <span className="font-semibold">
                {e.role}, {e.company}
              </span>{" "}
              <span className="text-[0.92rem] text-muted tabular-nums">{e.dates}</span>
              <br />
              <span className="text-[0.95rem] text-muted">{e.note}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="skills" title="Skills">
        <Rows rows={skills.map((s) => ({ label: s.group, text: s.items.join(", ") }))} />
      </Section>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))] gap-x-10 print:grid-cols-2 print:gap-x-6">
        <Section id="education" title="Education">
          <ul>
            {education.map((ed) => (
              <li key={ed.degree} className="row border-t border-border py-2.5 leading-normal first:border-t-0 first:pt-0 print:py-0.5">
                <strong>{ed.degree}</strong>
                <br />
                {ed.place} <span className="text-muted">· {ed.dates}</span>
              </li>
            ))}
          </ul>
        </Section>
        <Section id="recognition" title="Recognition">
          <ul>
            {awards.map((a) => (
              <li key={a.title} className="row border-t border-border py-2.5 leading-normal first:border-t-0 first:pt-0 print:py-0.5">
                <strong>{a.title}</strong> <span className="text-muted">· {a.date}</span>
                <span className="print:hidden">
                  <br />
                  {a.text}
                </span>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <Section id="also" title="Also">
        <Rows rows={other} />
      </Section>
    </>
  );
}
