// Default "proof of work" cards. These are ILLUSTRATIVE examples (sampleData: true),
// built from typical US benchmarks for each industry, not real client results.
// The site labels them as such. Replace with verified client work as it comes in
// (add it in the admin with "Sample data" unchecked).
// Used by src/seed.ts and src/sync-content.ts (matched by slug).

import type { CaseStudy } from "@/payload-types";

type LexicalText = NonNullable<CaseStudy["challenge"]>;

export const lexicalParagraph = (text: string): LexicalText => ({
  root: {
    type: "root",
    format: "" as const,
    indent: 0,
    version: 1,
    direction: "ltr" as const,
    children: [
      {
        type: "paragraph",
        format: "",
        indent: 0,
        version: 1,
        direction: "ltr",
        textFormat: 0,
        textStyle: "",
        children: [
          { type: "text", text, format: 0, detail: 0, mode: "normal", style: "", version: 1 },
        ],
      },
    ],
  },
});

type CaseStudySeed = {
  title: string;
  slug: string;
  client: string;
  industry: string;
  challenge: string;
  strategy: string;
  results: { stat: string; label: string }[];
};

export const CASE_STUDIES: CaseStudySeed[] = [
  {
    title: "UGC ads took a DTC skincare brand from 1.4x to 3.1x ROAS",
    slug: "dtc-skincare-ugc-roas",
    client: "DTC skincare brand · $15k/mo ad spend · 90 days",
    industry: "Ecommerce",
    challenge:
      "Polished studio ads had stalled at 1.4x ROAS and CPA kept climbing every month.",
    strategy:
      "20 creator-made UGC videos a month, weekly hook testing, and a rebuilt offer-led landing page.",
    results: [
      { stat: "3.1x", label: "ROAS" },
      { stat: "−38%", label: "Cost per purchase" },
      { stat: "90 days", label: "To scale" },
    ],
  },
  {
    title: "A med spa booked 64 consultations a month from Instagram and Google",
    slug: "med-spa-booked-consults",
    client: "Med spa, Austin TX · $4k/mo ad spend · 60 days",
    industry: "Local Business",
    challenge:
      "Beautiful feed, almost no bookings. Leads came only from referrals and walk-ins.",
    strategy:
      "Meta lead ads with before/after Reels, an instant booking form, and a fully optimized Google Business Profile.",
    results: [
      { stat: "64", label: "Booked consults / mo" },
      { stat: "$38", label: "Cost per lead" },
      { stat: "Top 3", label: "Google Maps ranking" },
    ],
  },
  {
    title: "An HVAC company doubled booked jobs without raising its budget",
    slug: "hvac-booked-jobs",
    client: "HVAC company, Phoenix AZ · $6k/mo ad spend · 4 months",
    industry: "Home Services",
    challenge:
      "Paying for clicks that never called, with no tracking of which ads produced booked jobs.",
    strategy:
      "Call tracking, Local Services Ads, service-area landing pages and Local SEO for every city served.",
    results: [
      { stat: "2.1x", label: "Booked jobs" },
      { stat: "$61", label: "Cost per booked job" },
      { stat: "+180%", label: "Calls from Maps" },
    ],
  },
  {
    title: "A business coach filled 11 sales calls a week with Reels and a webinar funnel",
    slug: "coach-webinar-funnel",
    client: "Business coach · $3k/mo ad spend · 75 days",
    industry: "Coaching & Consulting",
    challenge:
      "Organic posting brought followers but not clients, and calendar slots sat empty.",
    strategy:
      "Daily short-form video, a free webinar funnel, Meta retargeting and an automated email follow-up sequence.",
    results: [
      { stat: "11", label: "Sales calls / week" },
      { stat: "$24", label: "Cost per lead" },
      { stat: "3.2x", label: "Lead volume" },
    ],
  },
  {
    title: "A realtor team turned short-form video into 47 buyer leads a month",
    slug: "realtor-video-leads",
    client: "Realtor team, Tampa FL · $2.5k/mo ad spend · 90 days",
    industry: "Real Estate",
    challenge:
      "Relied on Zillow leads that were expensive, shared with other agents, and slow to convert.",
    strategy:
      "Neighborhood-guide Reels, listing tours, and Meta lead ads targeting relocating buyers.",
    results: [
      { stat: "47", label: "Buyer leads / mo" },
      { stat: "180k", label: "Monthly video views" },
      { stat: "$53", label: "Cost per lead" },
    ],
  },
  {
    title: "A Shopify apparel brand made 31% of revenue from email and SMS",
    slug: "shopify-apparel-email",
    client: "Shopify apparel brand · $20k/mo revenue · 4 months",
    industry: "Ecommerce",
    challenge:
      "Almost every sale came from paid ads; repeat purchase rate was under 10%.",
    strategy:
      "Welcome, abandoned-cart and post-purchase flows, plus weekly campaigns built from UGC content.",
    results: [
      { stat: "31%", label: "Revenue from email/SMS" },
      { stat: "+2.4x", label: "Repeat purchases" },
      { stat: "$0", label: "Extra ad spend" },
    ],
  },
];
