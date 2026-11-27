import type { BlockSplitBannerData } from "./block-split-banner.schema";

const full: BlockSplitBannerData = {
  direction: "ltr",
  title: "Leiame koos sinu ettevõttele sobiva toe",
  content:
    "<p>Olenemata sellest, kas plaanid oma ettevõtet kasvatada, uusi lahendusi arendada või välisturgudele laieneda, aitab EIS leida sinu ettevõttele sobivaid rahastusvõimalusi, teenuseid ja eksperdinõu. Võta meie meeskonnaga ühendust, räägi oma eesmärkidest ning leiame koos kõige sobivamad järgmised sammud.</p>",
  image: { src: "/api/assets/eb3fb358-99a4-478d-8cba-9b84d1313942", width: 1122, height: 1402 },
  buttons: [
    {
      label: "Võta ühendust",
      appearance: "primary",
      iconLeft: "Icon.Phone",
      iconRight: null,
      link: { type: "action", action: "contact-popup" },
    },
  ],
};

const reversed: BlockSplitBannerData = { ...full, direction: "rtl" };

const figma: BlockSplitBannerData = {
  ...full,
  buttons: [
    {
      label: "Võta ühendust",
      appearance: "primary",
      iconLeft: "Icon.Phone",
      iconRight: null,
      link: null,
    },
  ],
};

const minimal: BlockSplitBannerData = {
  direction: "ltr",
  title: "Leiame koos sinu ettevõttele sobiva toe",
  content: null,
  image: null,
  buttons: [],
};

export const blockSplitBannerMocks = { full, reversed, minimal, figma };
