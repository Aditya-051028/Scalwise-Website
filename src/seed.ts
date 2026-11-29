import { getPayload } from "payload";
import config from "@payload-config";
import { SERVICES, serviceSlug } from "./lib/content/services-data";
import { PRICING_PLANS, PRICING_FAQ_UPDATES } from "./lib/content/pricing-data";
import { CASE_STUDIES, lexicalParagraph } from "./lib/content/case-studies-data";

async function seed() {
  console.log("[seed] initializing payload...");
  const payload = await getPayload({ config });
  console.log("[seed] payload initialized");

  const { totalDocs } = await payload.count({ collection: "services" });
  console.log("[seed] existing services:", totalDocs);
  if (totalDocs > 0) {
    console.log("Already seeded — skipping. Delete existing docs to reseed.");
    return;
  }



  for (const [i, s] of SERVICES.entries()) {
    await payload.create({
      collection: "services",
      data: { ...s, slug: serviceSlug(s.title), order: i },
    });
  }

  for (const plan of PRICING_PLANS) {
    await payload.create({ collection: "pricing", data: plan });
  }

  const faqs = [
    {
      question: "How does billing work for ad spend?",
      answer:
        "Your monthly fee covers our management — ad spend itself is billed separately and paid directly to the platform (Meta or Google). Ascent includes management for up to ₹15,000/month in Meta spend, Apex up to ₹40,000/month; beyond that it's an additional 12% of spend.",
    },
    {
      question: "What does “founding-client pricing” mean?",
      answer:
        "It's locked in for our first cohort of clients and won't change while you stay active — pricing is revised for clients who join after.",
    },
    {
      question: "How am I billed?",
      answer:
        "Plans are billed monthly, plus applicable taxes. Ad platform spend is billed separately by Meta or Google directly.",
    },
    {
      question: "Which platforms do you run ads on?",
      answer:
        "Meta (Facebook and Instagram) is included in the Ascent and Apex plans. Google Ads is available as part of our broader service list — reach out with your goals and we'll scope it.",
    },
    {
      question: "My business isn't D2C or local — can you still help?",
      answer:
        "Our core packages are built around content, Meta Ads, and local SEO, but we also take on custom scopes for other business types — get in touch and we'll tell you honestly if we're a fit.",
    },
    {
      question: "How fast will I see results?",
      answer:
        "Local SEO and content compound over months, not days. Meta Ads can start generating leads within the first couple of weeks of launch. We report weekly so you're never guessing where things stand.",
    },
  ];

  for (const [i, f] of faqs.entries()) {
    const updated = PRICING_FAQ_UPDATES.find((u) => u.question === f.question);
    await payload.create({ collection: "faqs", data: { ...f, ...updated, order: i } });
  }

  const testimonials = [
    {
      clientName: "D2C Skincare Founder",
      quote:
        "Scalwise didn't just run ads — they told us which SKUs to stop promoting. That's the kind of call that actually moves CAC.",
      resultStat: "Illustrative example",
      rating: 5,
      sampleData: true,
    },
    {
      clientName: "Local Restaurant Owner",
      quote:
        "Our Google Business Profile went from invisible to the first result for “near me” searches in our category within weeks.",
      resultStat: "Illustrative example",
      rating: 5,
      sampleData: true,
    },
    {
      clientName: "Real Estate Agent",
      quote:
        "The weekly reporting alone was worth it — I finally knew what my ad spend was actually doing.",
      resultStat: "Illustrative example",
      rating: 5,
      sampleData: true,
    },
  ];

  for (const t of testimonials) {
    await payload.create({ collection: "testimonials", data: t });
  }

  for (const c of CASE_STUDIES) {
    await payload.create({
      collection: "case-studies",
      data: {
        ...c,
        challenge: lexicalParagraph(c.challenge),
        strategy: lexicalParagraph(c.strategy),
        sampleData: true,
      },
    });
  }

  await payload.updateGlobal({
    slug: "site-settings",
    data: { companyName: "Scalwise Media" },
  });

  console.log("[seed] done");
}

seed()
  .then(() => {
    console.log("[seed] script finished, exiting");
    process.exitCode = 0;
  })
  .catch((err) => {
    console.error("[seed] failed:", err);
    process.exitCode = 1;
  });
