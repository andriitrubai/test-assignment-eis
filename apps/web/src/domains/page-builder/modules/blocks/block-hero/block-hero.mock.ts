import type { BlockHeroData } from "./block-hero.schema";

const full: BlockHeroData = {
  supTitle: "Ettevõtluse ja Innovatsiooni Sihtasutus",
  title: "Anname hoogu Eesti majandusele.",
  content: "<p>Aitame ettevõtetel areneda, laieneda välisturgudele ja kujundada paremat elukeskkonda.</p>",
  image: { src: "/api/assets/f755613b-9954-4e3a-8580-aadad25713a7", width: 1440, height: 640 },
  showSearchBar: true,
  buttons: [
    {
      label: "Kasvada ettevõttena",
      appearance: "primary",
      iconLeft: null,
      iconRight: "Icon.ArrowRight",
      link: { type: "page", href: "/kasva-ettevottena" },
    },
    {
      label: "Võta ühendust",
      appearance: "secondary",
      iconLeft: null,
      iconRight: null,
      link: { type: "action", action: "contact-popup" },
    },
  ],
};

const minimal: BlockHeroData = {
  supTitle: null,
  title: "Kasva ettevõttena",
  content: null,
  image: null,
  showSearchBar: false,
  buttons: [],
};

const figma: BlockHeroData = {
  supTitle: "ETTEVÕTLUSE JA INNOVATSIOONI SIHTASUTUS",
  title: "Anname hoogu Eesti majandusele.",
  content: "<p>Aitame ettevõtetel areneda, laieneda välisturgudele ja kujundada paremat elukeskkonda.</p>",
  image: { src: "/api/assets/f755613b-9954-4e3a-8580-aadad25713a7", width: 1162, height: 808 },
  showSearchBar: true,
  buttons: [],
};

export const blockHeroMocks = { full, minimal, figma };
