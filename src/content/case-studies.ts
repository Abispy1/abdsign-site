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
    galleryCaptions: ["Member home", "Calendar", "AI meals", "Leaderboard"],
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
    galleryCaptions: [
      "Member home",
      "Class calendar",
      "QR check-in",
      "Membership and freeze days",
    ],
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
    galleryCaptions: ["Home", "Points of sale", "All products"],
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
    galleryCaptions: [
      "Homepage",
      "Product page",
      "Category page",
      "Mobile homepage",
      "Mobile product page",
    ],
  },

  "drtagy-instagram": {
    role: "Head of E-commerce & Marketing",
    year: 2026,
    tools: [], // TODO: add tools
    platform: "Instagram (Turkish)",
    overview:
      "A month of Instagram carousels and stories for DR.TAGY's Eyeluxe lash and brow serum, built around real customer results, reviews and product education.",
    challenge: "", // TODO: add the challenge
    whatIDid: [
      "Created the carousels and stories in DR.TAGY's green and gold",
      "Turned customer reviews and before/after photos into posts",
      "Planned the educational series: how to use it, what to check before buying, the most asked questions",
    ],
    result: "", // TODO: add the result
    galleryCaptions: [
      "Before you buy, turn the box",
      "The power of peptides",
      "From sketch to product",
      "Before and after",
      "10-day Eyeluxe diary",
      "Send it to a friend",
      "5 habits that damage lashes",
      "5 most asked questions",
      "Real reviews",
      "Story: read this first",
      "Story: before and after",
    ],
  },

  "itqan-education": {
    role: "Social Media Designer",
    year: null, // TODO: add year
    tools: [], // TODO: add tools
    platform: "Instagram",
    overview:
      "Itqan Education helps Arabic-speaking students study at Turkish universities. I designed their Arabic Instagram posts for admissions campaigns, such as Medipol University.",
    challenge: "", // TODO: add the challenge
    whatIDid: [
      "Designed Arabic admission campaign posts in the brand's teal style",
    ],
    result: "", // TODO: add the result
    galleryCaptions: ["Instagram posts"],
  },

  tamencom: {
    role: "Social Media Designer",
    year: null, // TODO: add year
    tools: [], // TODO: add tools
    platform: "Instagram",
    overview:
      "Tamencom sells health insurance. I designed Arabic Instagram posts showing prices by age group, including a Ramadan offer with up to 80% off.",
    challenge: "", // TODO: add the challenge
    whatIDid: [
      "Designed Arabic price-table posts for health insurance",
      "Designed the Ramadan campaign post",
    ],
    result: "", // TODO: add the result
    galleryCaptions: ["Instagram posts"],
  },

  "coffee-shop": {
    role: "Social Media Designer",
    year: null, // TODO: add year
    tools: [], // TODO: add tools
    platform: "Instagram",
    overview:
      "A set of Instagram posts for a coffee shop, built around coffee moments: Monday mornings, coffee time and a good start to the day.",
    challenge: "", // TODO: add the challenge
    whatIDid: [
      "Designed a set of Instagram posts and how they sit together in the feed",
    ],
    result: "", // TODO: add the result
    galleryCaptions: ["Instagram posts"],
  },

  "itqan-sigorta": {
    role: "Social Media Designer",
    year: null, // TODO: add year
    tools: [], // TODO: add tools
    platform: "Instagram",
    overview:
      "Itqan Sigorta is an insurance agency in Turkey. I designed their Turkish Instagram grid covering health, car, home, boat and travel insurance.",
    challenge: "", // TODO: add the challenge
    whatIDid: [
      "Designed a 9-post Instagram grid, one post per insurance type",
      "Designed a story ad for a 5% discount campaign",
    ],
    result: "", // TODO: add the result
    galleryCaptions: ["Instagram grid and story"],
  },

  "tresor-global": {
    role: "Senior Graphic Designer",
    year: null, // TODO: add year
    tools: [], // TODO: add tools
    platform: "Instagram",
    overview:
      "Tresor Global sells residential projects in Istanbul. I designed Arabic and English Instagram posts for projects such as Volony Ömerli and Referans Beşiktaş.",
    challenge: "", // TODO: add the challenge
    whatIDid: [
      "Designed bilingual Arabic/English posts for each residential project",
    ],
    result: "", // TODO: add the result
    galleryCaptions: ["Instagram posts"],
  },

  "albayt-almomayaz": {
    role: "Graphic Designer",
    year: null, // TODO: add year
    tools: [], // TODO: add tools
    platform: "Instagram",
    overview:
      "Albayt Almomayaz is a real estate company in Istanbul. I designed Arabic Instagram posts for their projects and for Turkish citizenship through property investment.",
    challenge: "", // TODO: add the challenge
    whatIDid: [
      "Designed Arabic posts for residential projects",
      "Designed posts for the citizenship-by-investment offer",
    ],
    result: "", // TODO: add the result
    galleryCaptions: ["Instagram posts"],
  },
};

export const getCaseStudy = (slug: string): CaseStudy | undefined => caseStudies[slug];
