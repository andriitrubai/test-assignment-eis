import type { BlockCardsGrid2Data } from "./block-cards-grid2.schema";

const full: BlockCardsGrid2Data = {
  title: "Mis ettevõttes muutub?",
  content: "<p>Digitaliseerimise teekaart aitab näha, kuhu ettevõte liigub ja millised sammud on järgmised.</p>",
  columnsCount: 3,
  items: [
    {
      title: "Juhtimise ja strateegia arendamine",
      description: "Arenda ettevõtte juhtimist ja strateegiat.",
      link: { type: "page", href: "/juhtimine" },
    },
    {
      title: "Digitaliseerimine",
      description: "Muuda oma ettevõte digitaalsemaks.",
      link: { type: "url", href: "https://eis.ee" },
    },
    { title: "Finantseerimine", description: "Leia ettevõttele sobiv rahastus.", link: null },
  ],
};

const minimal: BlockCardsGrid2Data = {
  title: "Leia oma ettevõtte arengusuund.",
  content: null,
  columnsCount: 2,
  items: [],
};

const figma: BlockCardsGrid2Data = {
  title: "Leia oma ettevõtte arengusuund.",
  content:
    "<p>Aitame sul seada strateegilisi eesmärke, arendada oskusi ning leida sobivaid spetsialiste ja rahastusvõimalusi. Vali valdkond või leia teenus allolevast nimekirjast.</p>",
  columnsCount: 4,
  items: [
    {
      title: "Juhtimise ja strateegia arendamine",
      description: "Arenda ettevõtte juhtimist ja strateegiat.",
      link: null,
    },
    { title: "Digitaliseerimine", description: "Muuda oma ettevõte digitaalsemaks.", link: null },
    { title: "Välistalendi kaasamine", description: "Kaasa rahvusvahelisi spetsialiste.", link: null },
    { title: "Finantseerimine", description: "Leia ettevõttele sobiv rahastus.", link: null },
  ],
};

export const blockCardsGrid2Mocks = { full, minimal, figma };
