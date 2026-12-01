import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for doesn't exist. Head back to Hannah Redmond's CV or her project portfolio.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <h1 className="font-serif text-[clamp(2rem,6vw,3rem)] leading-tight font-semibold">Page not found</h1>
      <p className="mt-4 font-serif text-[1.2rem]">
        Sorry, that page doesn&apos;t exist. Try the <Link href="/">CV</Link> or the{" "}
        <Link href="/projects/">project portfolio</Link>.
      </p>
    </>
  );
}
