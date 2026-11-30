import { getPayloadClient } from "@/lib/payload";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProofGrid } from "./ProofGrid";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { PRIMARY_CTA } from "@/lib/content/cta";

export async function Proof() {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({ collection: "case-studies", sort: "createdAt", limit: 50 });

  return (
    <section id="proof" className="px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Proof of work"
          title="What growth looks like for brands like yours"
          description="Problem, plan, and the numbers that move. Cards marked Illustrative show typical results for each industry, based on US benchmarks; verified client results are marked as such."
        />
        <ProofGrid caseStudies={docs} />
        <Reveal className="mt-12 flex flex-col items-center gap-4 text-center">
          <p className="text-[15px] text-paper">
            Want a plan built around numbers like these for your business?
          </p>
          <Button href="#contact">{PRIMARY_CTA}</Button>
        </Reveal>
      </div>
    </section>
  );
}
