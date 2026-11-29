import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Results", href: "/#proof" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Products", href: "/products" },
];

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex flex-1 items-center px-6 py-32 md:px-12">
        <div className="mx-auto max-w-xl text-center">
          <p className="eyebrow">404</p>
          <h1 className="mt-3 font-display text-3xl font-bold text-paper sm:text-4xl">
            This page doesn&rsquo;t exist
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-lavender">
            The link may be old or mistyped. Here&rsquo;s where most people are headed:
          </p>
          <ul className="mt-8 flex flex-wrap justify-center gap-3">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="rounded-full border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-wide text-lavender transition-colors hover:border-neon hover:text-neon"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Button href="/">Back to home</Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
