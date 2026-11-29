import type { SERVICE_INTERESTS } from "./plan-options";

type ServiceSeed = {
  title: string;
  category: (typeof SERVICE_INTERESTS)[number];
  shortDescription: string;
};

// Default service catalogue. Used by src/seed.ts for a fresh database and by
// src/sync-services.ts to add any missing ones to an existing database.
// Order here is the display order within each category card.
export const SERVICES: readonly ServiceSeed[] = [
  {
    title: "Meta Ads",
    category: "Performance Marketing",
    shortDescription:
      "Facebook and Instagram campaigns built around your actual CAC target, not just impressions.",
  },
  {
    title: "Google Ads",
    category: "Performance Marketing",
    shortDescription: "Search and Shopping campaigns that catch people already looking to buy.",
  },
  {
    title: "UGC Ads",
    category: "Performance Marketing",
    shortDescription:
      "Creator-made video ads that look native to the feed and outperform polished studio creative.",
  },
  {
    title: "YouTube Ads",
    category: "Performance Marketing",
    shortDescription: "Video campaigns that build demand and retarget viewers who are ready to buy.",
  },
  {
    title: "LinkedIn Ads",
    category: "Performance Marketing",
    shortDescription: "B2B campaigns aimed at the exact job titles and companies you sell to.",
  },
  {
    title: "SEO",
    category: "SEO & Local",
    shortDescription:
      "Rank for the searches your buyers actually type, not just traffic-volume keywords.",
  },
  {
    title: "Local SEO",
    category: "SEO & Local",
    shortDescription: "Google Business Profile and local-pack optimization for “near me” searches.",
  },
  {
    title: "Ecommerce SEO",
    category: "SEO & Local",
    shortDescription: "Product and category pages that rank for buying-intent searches.",
  },
  {
    title: "Website Development",
    category: "Web & Landing Pages",
    shortDescription: "Fast, conversion-built sites — not just good-looking ones.",
  },
  {
    title: "Landing Pages",
    category: "Web & Landing Pages",
    shortDescription: "Single-purpose pages built to convert one specific offer.",
  },
  {
    title: "Shopify Stores",
    category: "Web & Landing Pages",
    shortDescription: "Shopify builds and redesigns tuned for add-to-cart and checkout rate.",
  },
  {
    title: "Content Marketing",
    category: "Content & Social",
    shortDescription: "Content that ranks and gets shared, tied to what you actually sell.",
  },
  {
    title: "Social Media Management",
    category: "Content & Social",
    shortDescription: "Consistent posting and community management that builds a real audience.",
  },
  {
    title: "Short-Form Video",
    category: "Content & Social",
    shortDescription: "Reels and Shorts scripted, shot and edited to stop the scroll.",
  },
  {
    title: "Influencer Marketing",
    category: "Content & Social",
    shortDescription: "Creator partnerships matched to your audience, tracked to real sales.",
  },
  {
    title: "Email Marketing",
    category: "Content & Social",
    shortDescription: "Lifecycle and campaign email that turns subscribers into repeat buyers.",
  },
  {
    title: "Conversion Rate Optimization",
    category: "Automation & CRO",
    shortDescription: "Turn more of your existing traffic into leads — before you spend more on ads.",
  },
  {
    title: "Marketing Automation",
    category: "Automation & CRO",
    shortDescription: "Follow-up sequences and lead routing that run without you.",
  },
  {
    title: "AI Automation",
    category: "Automation & CRO",
    shortDescription: "AI-powered workflows for lead qualification, reporting, and follow-up.",
  },
  {
    title: "Analytics",
    category: "Automation & CRO",
    shortDescription: "Dashboards that show CAC, ROAS, and CPL — not vanity metrics.",
  },
  {
    title: "Brand Strategy",
    category: "Brand & Strategy",
    shortDescription: "Positioning and messaging that makes the rest of this work harder.",
  },
  {
    title: "Brand Identity",
    category: "Brand & Strategy",
    shortDescription: "Logo, colours and type system that look consistent everywhere you show up.",
  },
  {
    title: "Creative Strategy",
    category: "Brand & Strategy",
    shortDescription: "Ad angles, hooks and testing plans so every creative has a reason to exist.",
  },
];

export const serviceSlug = (title: string) => title.toLowerCase().replace(/\s+/g, "-");
