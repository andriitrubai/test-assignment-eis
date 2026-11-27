import type { BlockCardsGridData, BlockCardsGridItemData } from "./block-cards-grid.schema";

const full: BlockCardsGridData = {
  title: "Viime ühiselt sinu eesmärgid ellu",
  items: [
    {
      title: "Kasvada ettevõttena",
      description: "Leia rahastust, eksperdinõu ja praktilist tuge oma ettevõtte kasvatamiseks.",
      image: { src: "/api/assets/0ef75a68-a3d7-4b92-bfc5-cc859eaabe00", width: 640, height: 480 },
      link: { type: "page", href: "/kasva-ettevottena" },
    },
    {
      title: "Laieneda uutele turgudele",
      description: "Avasta ekspordivõimalusi ja loo kontakte rahvusvahelistel turgudel.",
      image: { src: "/api/assets/9ae5e392-8c7d-4644-a243-6522cffcb8f9", width: null, height: null },
      link: { type: "url", href: "https://eis.ee" },
    },
    {
      title: "Innoveerida ja kaitsta äri",
      description: "Arenda uusi tooteid ja kaitse oma intellektuaalomandit.",
      image: null,
      link: null,
    },
  ],
};

const toFigmaItem = (title: string, description: string, assetId: string): BlockCardsGridItemData => ({
  title,
  description,
  image: { src: `/api/assets/${assetId}`, width: 1122, height: 1402 },
  link: { type: "page", href: "/" },
});

const figma: BlockCardsGridData = {
  title: "Viime ühiselt sinu eesmärgid ellu",
  items: [
    toFigmaItem(
      "Kasvada\nettevõttena",
      "Leia rahastust, eksperdinõu ja praktilist tuge oma ettevõtte kasvatamiseks.",
      "0ef75a68-a3d7-4b92-bfc5-cc859eaabe00",
    ),
    toFigmaItem(
      "Laieneda\nuutele turgudele",
      "Avasta ekspordivõimalusi ja loo kontakte rahvusvahelistel turgudel.",
      "9ae5e392-8c7d-4644-a243-6522cffcb8f9",
    ),
    toFigmaItem(
      "Innoveerida",
      "Arenda uusi lahendusi, tugevda innovatsiooni ja kaitse oma ettevõtet.",
      "19692692-ad67-4b27-95b3-1efabd3c5eb8",
    ),
    toFigmaItem(
      "Muutuda\nkestlikumaks",
      "Leia nõu ja tuge kestlikumate ning ressursitõhusamate ärilahenduste loomiseks.",
      "9a701297-442f-4121-b150-f0a6f43357ae",
    ),
  ],
};

const empty: BlockCardsGridData = {
  title: null,
  items: [],
};

export const blockCardsGridMocks = { full, empty, figma };
