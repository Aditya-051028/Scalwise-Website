// Default pricing plans (USD, US clients). Used by src/seed.ts for a fresh
// database and by src/sync-content.ts to update an existing one (matched by planName).
export const PRICING_PLANS = [
  {
    planName: "Liftoff",
    tierLabel: "Get discovered",
    price: 997,
    currency: "USD",
    billingPeriod: "Monthly" as const,
    priceNote: "Billed monthly · custom scopes available",
    features: [
      { label: "10 short-form videos / month (Reels, TikTok, Shorts)" },
      { label: "5 scroll-stopping static creatives" },
      { label: "Hook-first captions written for you" },
      { label: "Content calendar + posting handled" },
      { label: "Instagram & TikTok profile optimization" },
      { label: "Monthly performance report" },
    ],
    adSpendNote: null,
    popular: false,
    ctaLabel: "Book a Free Strategy Call",
    order: 0,
  },
  {
    planName: "Ascent",
    tierLabel: "Build momentum",
    price: 1997,
    currency: "USD",
    billingPeriod: "Monthly" as const,
    priceNote: "Billed monthly · custom scopes available",
    features: [
      { label: "Everything in Liftoff, plus:" },
      { label: "12 short-form videos / month" },
      { label: "8 static ad & post creatives" },
      { label: "Scripts written by our creative team" },
      { label: "Meta Ads setup & management" },
      { label: "Google Business Profile optimization" },
      { label: "Weekly reporting on leads, CPL & ROAS" },
    ],
    adSpendNote:
      "Covers management of up to $3,000/mo in Meta ad spend. Beyond that, 12% of spend. Ad spend is paid directly to Meta, never marked up.",
    popular: true,
    ctaLabel: "Book a Free Strategy Call",
    order: 1,
  },
  {
    planName: "Apex",
    tierLabel: "Own the market",
    price: 3497,
    currency: "USD",
    billingPeriod: "Monthly" as const,
    priceNote: "Billed monthly · custom scopes available",
    features: [
      { label: "Everything in Ascent, plus:" },
      { label: "18 short-form videos / month" },
      { label: "12 static ad & post creatives" },
      { label: "Meta Ads scaling & creative testing" },
      { label: "Instagram + Google Business Profile management" },
      { label: "Offer & funnel strategy" },
      { label: "Weekly strategy call & performance review" },
    ],
    adSpendNote:
      "Covers management of up to $10,000/mo in Meta ad spend. Beyond that, 12% of spend. Ad spend is paid directly to Meta, never marked up.",
    popular: false,
    ctaLabel: "Book a Free Strategy Call",
    order: 2,
  },
];

// FAQ answers that mention pricing, rewritten for USD. Matched by question.
export const PRICING_FAQ_UPDATES = [
  {
    question: "How does billing work for ad spend?",
    answer:
      "Your monthly fee covers our management. Ad spend itself is paid directly to the platform (Meta or Google), so we never mark it up. Ascent includes management of up to $3,000/month in Meta spend and Apex up to $10,000/month; beyond that it's 12% of spend.",
  },
  {
    question: "How am I billed?",
    answer:
      "Plans are billed monthly in USD. Ad platform spend is billed to you directly by Meta or Google.",
  },
];
