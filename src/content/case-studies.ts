// Case study content for /work/[slug], keyed by project slug (see projects.ts).
//
// Empty values hide their section on the page: "" for text, [] for lists, null for year.
// Every empty field has a TODO comment so you can search for "TODO" to fill them in.
//
// Gallery images are picked up automatically from public/images/projects/[slug]/
// named 01.jpg, 02.jpg, … (jpg, jpeg, png or webp). `galleryCaptions[0]` is the caption
// for 01, `[1]` for 02, and so on. No images in the folder = no gallery section.

export type CaseStudy = {
  role: string;
  year: number | null;
  tools: string[];
  platform: string;
  liveUrl?: string;
  appStoreUrl?: string;
  overview: string;
  challenge: string;
  whatIDid: string[];
  result: string;
  galleryCaptions: string[];
};

export const caseStudies: Record<string, CaseStudy> = {
  "al-iraqiya": {
    role: "UI/UX Designer & Frontend Developer",
    year: 2026,
    tools: ["Figma", "Next.js", "TypeScript", "Tailwind CSS", "CMS"],
    platform: "Web (Arabic & English)",
    overview:
      "A bilingual news and sports platform for the Iraqi Media Network (Al Iraqiya), designed and built from scratch with full Arabic (RTL) and English (LTR) support.",
    challenge:
      "Every screen had to work equally well in Arabic and English — layouts, typography and navigation mirror between right-to-left and left-to-right without breaking.",
    whatIDid: [
      "Designed the editorial interfaces for news, sports and digital publishing",
      "Built responsive frontend systems in Next.js, TypeScript and Tailwind CSS",
      "Created reusable admin panels so the newsroom team can manage content",
      "Integrated the frontend with a CMS and handed the code over to the client's team via GitHub",
    ],
    result: "", // TODO: add the result
    galleryCaptions: [], // TODO: add captions once gallery images are in public/images/projects/al-iraqiya/
  },

  "river-gym": {
    role: "UI/UX Designer",
    year: 2025,
    tools: [], // TODO: add tools
    platform: "iOS app",
    appStoreUrl: "https://apps.apple.com/app/id6755570599",
    overview:
      "A role-based gym management app for The River Health Club in Iraq. Members track their fitness progress and manage their membership in one place.",
    challenge: "", // TODO: add the challenge
    whatIDid: [], // TODO: add what you did
    result: "", // TODO: add the result
    galleryCaptions: [], // TODO: add gallery images + captions
  },

  "lee-gym": {
    role: "UI/UX Designer",
    year: 2026,
    tools: [], // TODO: add tools
    platform: "iOS app",
    appStoreUrl: "https://apps.apple.com/app/id6776278378",
    overview:
      "A companion app for Le Fitness Center members. They can view their membership, follow classes and freeze it when they need a break.",
    challenge: "", // TODO: add the challenge
    whatIDid: [], // TODO: add what you did
    result: "", // TODO: add the result
    galleryCaptions: [], // TODO: add gallery images + captions
  },

  // Arabic text in any field is wrapped in <span lang="ar" dir="rtl"> automatically
  "dora-poultry": {
    role: "UI/UX Designer",
    year: 2026,
    tools: [], // TODO: add tools
    platform: "iOS app",
    appStoreUrl: "https://apps.apple.com/app/id6757960090",
    overview:
      "A product catalog and ordering app for Dora Poultry (مجزرة الدورة). Customers browse products, add them to a cart and send the order on WhatsApp in one tap. The team then confirms it and arranges delivery.",
    challenge: "", // TODO: add the challenge
    whatIDid: [], // TODO: add what you did
    result: "", // TODO: add the result
    galleryCaptions: [], // TODO: add gallery images + captions
  },

  drtagy: {
    role: "Head of E-commerce & Marketing",
    year: 2026,
    tools: [], // TODO: add tools
    platform: "Web — e-commerce",
    liveUrl: "https://drtagy.com",
    overview: "The online store for DR.TAGY Cosmetics, an Istanbul-based skincare brand.",
    challenge: "", // TODO: add the challenge
    whatIDid: [], // TODO: add what you did
    result: "", // TODO: add the result
    galleryCaptions: [], // TODO: add gallery images + captions
  },

  "pulse-tracker": {
    role: "", // TODO: add role
    year: null, // TODO: add year
    tools: [], // TODO: add tools
    platform: "", // TODO: add platform
    overview: "Concept app design exploring pulse and heart-rate tracking.", // TODO: confirm the topic
    challenge: "", // TODO: add the challenge
    whatIDid: [], // TODO: add what you did
    result: "", // TODO: add the result
    galleryCaptions: [], // TODO: add gallery images + captions
  },

  insightflow: {
    role: "", // TODO: add role
    year: null, // TODO: add year
    tools: [], // TODO: add tools
    platform: "", // TODO: add platform
    overview: "Concept app design exploring data insights and analytics.", // TODO: confirm the topic
    challenge: "", // TODO: add the challenge
    whatIDid: [], // TODO: add what you did
    result: "", // TODO: add the result
    galleryCaptions: [], // TODO: add gallery images + captions
  },

  "vendora-wallet": {
    role: "", // TODO: add role
    year: null, // TODO: add year
    tools: [], // TODO: add tools
    platform: "", // TODO: add platform
    overview: "Concept app design exploring a digital wallet.", // TODO: confirm the topic
    challenge: "", // TODO: add the challenge
    whatIDid: [], // TODO: add what you did
    result: "", // TODO: add the result
    galleryCaptions: [], // TODO: add gallery images + captions
  },
};

export const getCaseStudy = (slug: string): CaseStudy | undefined => caseStudies[slug];
