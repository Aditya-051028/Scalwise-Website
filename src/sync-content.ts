// Brings an existing database in line with the default content in src/lib/content:
// - services: adds missing ones (by slug) and resets display order; never edits
//   or deletes existing services, so admin edits to their text are kept.
// - pricing: overwrites each plan matched by planName (creates it if missing).
// - FAQs: overwrites the answers of the pricing-related questions.
// - case studies: replaces the illustrative (sampleData) cards with CASE_STUDIES;
//   real client results (sampleData unchecked) are never touched.
// Run: CI=true npx tsx src/sync-content.ts
import { getPayload } from "payload";
import config from "@payload-config";
import { SERVICES, serviceSlug } from "./lib/content/services-data";
import { PRICING_PLANS, PRICING_FAQ_UPDATES } from "./lib/content/pricing-data";
import { CASE_STUDIES, lexicalParagraph } from "./lib/content/case-studies-data";

async function sync() {
  const payload = await getPayload({ config });

  const { docs: services } = await payload.find({ collection: "services", limit: 500 });
  const bySlug = new Map(services.map((d) => [d.slug, d]));
  for (const [i, s] of SERVICES.entries()) {
    const slug = serviceSlug(s.title);
    const existing = bySlug.get(slug);
    if (existing) {
      await payload.update({ collection: "services", id: existing.id, data: { order: i } });
    } else {
      await payload.create({ collection: "services", data: { ...s, slug, order: i } });
      console.log("[sync-content] added service", s.title);
    }
  }

  for (const plan of PRICING_PLANS) {
    const { docs } = await payload.find({
      collection: "pricing",
      where: { planName: { equals: plan.planName } },
      limit: 1,
    });
    if (docs[0]) {
      await payload.update({ collection: "pricing", id: docs[0].id, data: plan });
    } else {
      await payload.create({ collection: "pricing", data: plan });
    }
    console.log("[sync-content] updated plan", plan.planName);
  }

  for (const f of PRICING_FAQ_UPDATES) {
    const { docs } = await payload.find({
      collection: "faqs",
      where: { question: { equals: f.question } },
      limit: 1,
    });
    if (docs[0]) {
      await payload.update({ collection: "faqs", id: docs[0].id, data: { answer: f.answer } });
      console.log("[sync-content] updated FAQ", f.question);
    }
  }

  const slugs = new Set(CASE_STUDIES.map((c) => c.slug));
  const { docs: oldSamples } = await payload.find({
    collection: "case-studies",
    where: { sampleData: { equals: true } },
    limit: 200,
  });
  for (const old of oldSamples) {
    if (!slugs.has(old.slug)) {
      await payload.delete({ collection: "case-studies", id: old.id });
      console.log("[sync-content] removed old sample", old.title);
    }
  }
  for (const c of CASE_STUDIES) {
    const data = {
      ...c,
      challenge: lexicalParagraph(c.challenge),
      strategy: lexicalParagraph(c.strategy),
      sampleData: true,
    };
    const { docs } = await payload.find({
      collection: "case-studies",
      where: { slug: { equals: c.slug } },
      limit: 1,
    });
    if (docs[0]) {
      if (docs[0].sampleData) await payload.update({ collection: "case-studies", id: docs[0].id, data });
    } else {
      await payload.create({ collection: "case-studies", data });
    }
  }
  console.log("[sync-content] case studies synced");

  console.log("[sync-content] done");
}

sync()
  .then(() => {
    process.exitCode = 0;
  })
  .catch((err) => {
    console.error("[sync-content] failed:", err);
    process.exitCode = 1;
  });
