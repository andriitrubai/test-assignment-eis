import type { BlockCardsGridData } from "./block-cards-grid.schema";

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

const empty: BlockCardsGridData = {
  title: null,
  items: [],
};

export const blockCardsGridMocks = { full, empty };
