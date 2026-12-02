// Free kits shown on /free-kits. They're delivered through Instagram: the visitor comments
// the keyword on @abdsignworks and gets the kit in DMs.
// Add a `link` to a kit to switch its button to a direct "Download free" link instead.
// While this list is empty the page shows "New kits coming soon".

export type FreeKit = {
  name: string;
  description: string;
  /** Word to comment on Instagram, shown large on the card */
  keyword: string;
  format: "PDF" | "Code" | "Checklist";
  /** Optional direct download (e.g. Google Drive) — replaces the Instagram button */
  link?: string;
};

export const freeKits: FreeKit[] = [
  {
    name: "Arabic Design Kit",
    description: "A PDF guide to working with Arabic type.",
    keyword: "ARABIC",
    format: "PDF",
  },
  {
    name: "Bounce Code",
    description: "The code behind a bounce scroll animation.",
    keyword: "BOUNCE",
    format: "Code",
  },
  {
    name: "RTL Checklist",
    description: "A checklist for building right-to-left interfaces.",
    keyword: "RTL",
    format: "Checklist",
  },
  {
    name: "Website Checklist",
    description: "A website checklist PDF, plus a free review of your site.",
    keyword: "AUDIT",
    format: "PDF",
  },
];
