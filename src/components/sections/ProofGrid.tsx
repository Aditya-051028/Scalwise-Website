"use client";

import { useMemo, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { GlassPanel } from "@/components/ui/GlassPanel";
import type { CaseStudy } from "@/payload-types";

// Flattens a Lexical rich-text value to plain text (the cards only need short sentences).
function plainText(value: unknown): string {
  const walk = (node: unknown): string => {
    if (!node || typeof node !== "object") return "";
    const n = node as { text?: string; children?: unknown[]; root?: unknown };
    if (typeof n.text === "string") return n.text;
    if (n.root) return walk(n.root);
    return (n.children ?? []).map(walk).join(" ");
  };
  return walk(value).replace(/\s+/g, " ").trim();
}

export function ProofGrid({ caseStudies }: { caseStudies: CaseStudy[] }) {
  const industries = useMemo(() => {
    const unique = new Set(
      caseStudies.map((c) => c.industry).filter((x): x is string => Boolean(x))
    );
    return ["All", ...Array.from(unique)];
  }, [caseStudies]);

  const [active, setActive] = useState("All");
  const filtered =
    active === "All" ? caseStudies : caseStudies.filter((c) => c.industry === active);

  return (
    <div className="mt-10">
      <div className="flex flex-wrap gap-2">
        {industries.map((industry) => (
          <button
            key={industry}
            type="button"
            onClick={() => setActive(industry)}
            className={`rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-wide transition-colors duration-200 ease-premium ${
              active === industry
                ? "border-neon text-neon"
                : "border-line text-lavender hover:border-purple-light/50 hover:text-paper"
            }`}
          >
            {industry}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {filtered.map((study, i) => (
          <Reveal key={study.id} delay={i * 0.06}>
            <GlassPanel className="flex h-full flex-col p-7">
              <div className="flex items-start justify-between gap-3">
                <span className="font-mono text-[11px] uppercase tracking-wide text-lavender/70">
                  {study.industry}
                </span>
                {study.sampleData ? (
                  <span
                    title="Illustrative example based on typical results for this industry, not a specific client"
                    className="shrink-0 rounded-full border border-neon/40 bg-neon/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-neon"
                  >
                    Illustrative
                  </span>
                ) : (
                  <span className="shrink-0 rounded-full border border-neon bg-neon px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wide text-void">
                    Client result
                  </span>
                )}
              </div>
              <h3 className="mt-4 font-display text-lg font-bold leading-snug text-paper">
                {study.title}
              </h3>
              {study.client ? (
                <p className="mt-2 font-mono text-[10.5px] uppercase tracking-wide text-lavender/60">
                  {study.client}
                </p>
              ) : null}

              {/* Outcome numbers first; the longer story sits behind a toggle. */}
              <div className="mt-5 grid grid-cols-3 gap-3 rounded-xl border border-line bg-white/[0.03] p-4">
                {study.results?.map((r) => (
                  <div key={r.id ?? r.label}>
                    <div className="whitespace-nowrap font-display text-xl font-bold text-neon xl:text-2xl">
                      {r.stat}
                    </div>
                    <div className="mt-1 font-mono text-[9.5px] uppercase leading-snug tracking-wide text-lavender">
                      {r.label}
                    </div>
                  </div>
                ))}
              </div>

              {plainText(study.challenge) || plainText(study.strategy) ? (
                <details className="group mt-auto pt-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wide text-lavender transition-colors duration-200 hover:text-neon [&::-webkit-details-marker]:hidden">
                    How we did it
                    <span
                      aria-hidden
                      className="text-neon transition-transform duration-200 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <dl className="mt-4 space-y-3 text-[13px] leading-relaxed">
                    {plainText(study.challenge) ? (
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-wide text-neon">
                          The problem
                        </dt>
                        <dd className="mt-0.5 text-lavender">{plainText(study.challenge)}</dd>
                      </div>
                    ) : null}
                    {plainText(study.strategy) ? (
                      <div>
                        <dt className="font-mono text-[10px] uppercase tracking-wide text-neon">
                          What we did
                        </dt>
                        <dd className="mt-0.5 text-lavender">{plainText(study.strategy)}</dd>
                      </div>
                    ) : null}
                  </dl>
                </details>
              ) : null}
            </GlassPanel>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
