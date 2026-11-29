import { getPayloadClient } from "@/lib/payload";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { PricingPlans } from "./PricingPlans";

export async function PricingSection() {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({ collection: "pricing", sort: "order", limit: 10 });

  return (
    <section id="pricing" className="px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple plans. Measurable growth."
          description="Done-for-you content and ads for US brands. We handle the strategy, creative, posting and optimization; you see leads, CPL and ROAS every week."
          align="center"
        />

        <Reveal className="mt-8 flex justify-center">
          <span className="flex items-center gap-2.5 rounded-full border border-neon/30 bg-neon/[0.07] px-5 py-2.5 font-mono text-[11px] uppercase tracking-wide text-paper">
            <span className="h-1.5 w-1.5 rounded-full bg-neon shadow-glow-neon" />
            Founding-client rates — locked in while you stay with us
          </span>
        </Reveal>

        <Reveal className="mt-12" delay={0.08}>
          <PricingPlans plans={docs} />
        </Reveal>

        <Reveal className="mt-12 flex flex-col items-center gap-4 text-center" delay={0.12}>
          <p className="text-[15px] text-paper">
            Not sure which plan fits?{" "}
            <a href="#contact" className="text-neon underline-offset-4 hover:underline">
              Book a free strategy call
            </a>{" "}
            and we&apos;ll recommend one, no pressure.
          </p>
          <p className="max-w-2xl font-mono text-[11px] leading-loose text-lavender/70">
            Prices in USD · Ad spend paid directly to Meta/Google, never marked up · Need
            something bigger? Every plan can be custom-scoped
          </p>
        </Reveal>
      </div>
    </section>
  );
}
