import type { Metadata } from "next";
import Image from "next/image";
import { projects } from "@/content/projects";
import { site } from "@/content/cv";

export const metadata: Metadata = {
  title: "Project portfolio",
  description:
    "Selected front end projects by Hannah Redmond, from React payment apps to accessible NCSC government websites, with screenshots and the technologies used.",
  alternates: { canonical: `${site.basePath}/projects/` },
};

const shot = (img: string) => `${site.basePath}/assets/images/screenshots/${img}`;
const thumb = (img: string) => `${site.basePath}/assets/images/thumbs/${img.replace(/\.\w+$/, ".webp")}`;

export default function Projects() {
  return (
    <>
      <h1 className="font-serif text-[clamp(2rem,6vw,3rem)] leading-tight font-semibold">Project portfolio</h1>
      <p className="mt-3 max-w-[44rem] text-muted">
        A selection of earlier projects. Some of this work isn&apos;t publicly available, so screenshots show the kind of
        applications built rather than live sites.
      </p>

      <ul className="mt-10 grid gap-12">
        {projects.map((p) => (
          <li key={p.title}>
            <h2 className="text-xl font-semibold">{p.link ? <a href={p.link}>{p.title}</a> : p.title}</h2>
            {p.duration && <p className="mt-0.5 text-[0.92rem] text-muted">{p.duration}</p>}
            {p.tagline && <p className="mt-2">{p.tagline}</p>}

            {p.screenshots.length > 0 && (
              <div className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(min(100%,14rem),1fr))] gap-3">
                {p.screenshots.map((s) => (
                  <figure key={s.img}>
                    <a
                      href={shot(s.img)}
                      className="block overflow-hidden rounded-[10px] border border-border bg-surface"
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
                    <figcaption className="mt-1.5 text-[0.85rem] text-muted">{s.desc}</figcaption>
                  </figure>
                ))}
              </div>
            )}

            {p.technologies.length > 0 && (
              <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-1.5">
                {p.technologies.map((t) => (
                  <li key={t} className="rounded-full border border-border px-2.5 py-0.5 text-[0.82rem] text-muted">
                    {t}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
