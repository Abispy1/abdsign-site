// Free kits shown on /free-kits. While this list is empty the page shows "New kits coming soon".
//
// cover is optional: put the image in public/images/kits/ and use its path, e.g.
// "/images/kits/arabic-ui-kit.jpg". Without a cover the card shows the grid placeholder.

export type FreeKit = {
  name: string;
  description: string;
  /** Google Drive (or other) download link — opens in a new tab */
  link: string;
  cover?: string;
  tags: string[];
};

export const freeKits: FreeKit[] = [
  // TODO: add the kits, e.g.
  // {
  //   name: "Kit name",
  //   description: "One or two lines about what's inside.",
  //   link: "https://drive.google.com/…",
  //   cover: "/images/kits/kit-name.jpg",
  //   tags: ["Figma", "UI Kit"],
  // },
];
