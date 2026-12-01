import Link from "next/link";
import { site } from "@/content/cv";
import { ThemeToggle } from "./theme-toggle";
import { NavLink } from "./nav-link";

export function SkipLink() {
  return (
    <a
      href="#main"
      className="absolute -top-16 left-4 z-10 rounded-[10px] bg-foreground px-4 py-2.5 font-semibold text-background no-underline focus:top-4"
    >
      Skip to content
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="print-hidden flex items-center justify-between gap-4 pb-10 max-sm:pb-7">
      <nav aria-label="Site" className="flex gap-1">
        <NavLink href="/">CV</NavLink>
        <NavLink href="/projects/">Portfolio</NavLink>
      </nav>
      <ThemeToggle />
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="print-hidden mt-16 border-t border-border pt-6 text-sm text-muted">
      <p>
        © {new Date().getFullYear()} {site.name} · Built with Next.js and Tailwind CSS, tested with Playwright ·{" "}
        <Link href={`https://github.com/${site.github}/cv`} className="inline-block py-1">
          Source on GitHub
        </Link>
      </p>
    </footer>
  );
}
