import type { BlockTabsData, BlockTabsGroupData, BlockTabsItemData } from "./block-tabs.schema";

const toVideo = (id: string, url: string, title: string | null = null, description: string | null = null) =>
  ({
    type: "video",
    url,
    title,
    description,
    image: { src: `/api/assets/${id}`, width: 1280, height: 720 },
    link: null,
  }) satisfies BlockTabsItemData;

const toText = (content: string) => ({ type: "text", content }) satisfies BlockTabsItemData;

const checklist = {
  type: "file",
  name: "Digitaliseerimise projektijuhtimise check-list.xlsx",
  href: "/api/assets/dacf3c01-94a3-4e79-8879-97122a712c48?download=true",
  format: "XLSX",
  size: 135_168,
  date: "2025-11-03T10:00:00.000Z",
} as const;

const figma: BlockTabsData = {
  title: "Kogemuslugu",
  description: null,
  groups: [
    {
      id: "9",
      label: null,
      items: [
        {
          ...toVideo(
            "2485788e-d943-4ce9-81d8-dedcbacec29c",
            "https://www.youtube.com/watch?v=2cqir4WMvz0",
            "Coffee People",
            "<p>Coffee People on hea näide täielikust pühendumisest – oma huvile, oma ettevõttele, oma varustajatele ning lõpptarbija võimalikult täiuslikule kohvikogemusele. Ettevõtete tootmise ja tarneahelate jätkusuutlikkuse tagamine ei ole enam erand, vaid saamas normiks ning Coffee People on kahtlemata konkurentidest suure sammu võrra ees.</p>",
          ),
          link: { label: "Link", link: { type: "url", href: "https://www.youtube.com/watch?v=2cqir4WMvz0" } },
        },
        {
          ...toVideo(
            "6850b3ce-f59c-462c-9762-0484f368bc2b",
            "https://www.youtube.com/watch?v=7jaqov557Sc",
            "Softrend",
            "<p>Softrend on mööblitootja, kes on selgelt läbi mõelnud oma kliendikogemuse ja positsioneerinud end turul vastavalt. Nad ei müü kliendile lihtsalt diivanit, vaid Softrendi eesmärk on pakkuda head kogemust pikkadeks aastateks ja seda alates hetkest, kui klient esimest korda salongi astub.</p>",
          ),
          link: { label: "Link", link: { type: "url", href: "https://www.youtube.com/watch?v=7jaqov557Sc" } },
        },
      ],
    },
  ],
};

const processLabels = [
  "Protsesside mudeldamine",
  "Äritarkvarade ülevaade",
  "Nõuete kirjeldamine",
  "Hanke ettevalmistus",
  "Pakkuja valimine",
  "Muudatuste juhtimine",
];

const toProcessGroup = (label: string, index: number): BlockTabsGroupData => ({
  id: String(index + 2),
  label,
  items: [
    toText(`<p>${label}: video ja seotud materjalid.</p>`),
    toVideo("9d376dfc-b840-48c7-9bb1-79e43bfdf531", `https://www.youtube.com/watch?v=video-${index + 2}`),
  ],
});

const figmaTabs: BlockTabsData = {
  title: "Protsess",
  description: "<p>Vali õppeteema ning tutvu videote ja seotud materjalidega.</p>",
  groups: [
    {
      id: "1",
      label: "Digitaliseerimise projektijuhtimine",
      items: [
        toText(
          "<p>Digitaliseerimisprojekti teadlik juhtimine hõlmab eesmärkide ja ajakava määratlemist, riskide maandamist ning meeskonna kaasamist, et projekt edukalt ellu viia.</p>",
        ),
        toVideo("d73f21f9-616b-4e87-9d8a-67267f0bf90c", "https://www.youtube.com/watch?v=MJkmt4a4WQ8"),
        toVideo("676942e3-2a8e-4c07-832a-877149347506", "https://www.youtube.com/watch?v=F4Cy3hNUx0o"),
        toVideo("d5b65c70-a888-4ee7-a976-6af7eaa48f5b", "https://www.youtube.com/watch?v=KI1sVMx6Wr4"),
        toVideo("1c562d18-7a92-4d25-baa9-8fcf8d072cb9", "https://www.youtube.com/watch?v=cFL1lYedKqw"),
        { type: "files", title: "Õppematerjalid", content: null, files: [checklist] },
      ],
    },
    ...processLabels.map(toProcessGroup),
    {
      id: "8",
      label: "Kasulikud lingid",
      items: [
        {
          type: "links",
          title: null,
          links: [
            { label: "Riigihangete tugi", link: { type: "url", href: "https://itl.ee/lepingud/" } },
            { label: "Digitugi", link: { type: "url", href: "https://itl.ee/digitugi/" } },
          ],
        },
      ],
    },
  ],
};

const offices: BlockTabsData = {
  title: "Meie kontorid",
  description: null,
  groups: ["Tallinn", "e-Estonia", "Tartu", "Pärnu"].map((label, index) => ({
    id: String(index + 10),
    label,
    items: [
      toText(
        `<p>${label}</p><p>Avatud: E-R 8.30–17.00</p><p>Kuidas meie juurde kõige hõlpsamini tulla?</p><p><a href="https://www.google.com/maps">Leia meid kaardilt</a></p>`,
      ),
    ],
  })),
};

const minimal: BlockTabsData = {
  title: "Kogemuslugu",
  description: null,
  groups: [{ id: "1", label: null, items: [] }],
};

export const blockTabsMocks = { figma, figmaTabs, offices, minimal };
