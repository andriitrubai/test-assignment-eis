import type { BlockContentData } from "./block-content.schema";

const figmaEligibility: BlockContentData = {
  title: "Kellele teenus sobib?",
  items: [
    {
      type: "rich",
      id: "rich-1",
      content:
        "<ol><li>Eesti äriühing, olenemata ettevõtte suurusest.</li><li>Eelmise kahe majandusaasta keskmine müügitulu vähemalt 200 000 €.</li><li>Vähese tähtsusega abi (VTA) ei ületa 300 000 €.</li><li>Olemas on ajakohane digitaliseerimise teekaart kolmeaastase tegevuskavaga.</li></ol>",
    },
    {
      type: "richCollapsible",
      id: "collapsible-1",
      title: "Millistele tegevusaladele teenus ei laiene?",
      content:
        "<ul><li>Põllumajandus, metsamajandus, kalapüük ning kala ja mereandide töötlemine.</li><li>Kivisöe ja nafta tootmisega seotud tegevusalad ning tubakatoodete tootmine.</li><li>Kinnisvarategevus ja hasartmängud.</li><li>Õigus- ja raamatupidamisteenused, juhtimisnõustamine, reklaam ja turu-uuringud.</li><li>Rentimine ja kasutusrent ning tööjõurenditeenused.</li></ul>",
    },
  ],
  sidebarItems: [
    { type: "keyValue", id: "kv-1", title: "Suurim toetus", value: "35 000" },
    { type: "keyValue", id: "kv-2", title: "Omafinantseering", value: "30%-50%" },
    { type: "keyValue", id: "kv-3", title: "Kogu toetussumma", value: "2 500 000" },
    { type: "keyValue", id: "kv-4", title: "Infotund toimus", value: "06.10.2025" },
    { type: "keyValue", id: "kv-5", title: "Staatus", value: "Suletud" },
    {
      type: "button",
      id: "button-1",
      button: {
        label: "Esita taotlus",
        appearance: "primary",
        iconLeft: null,
        iconRight: "Icon.LinkExternal",
        link: null,
      },
      description: null,
    },
  ],
};

const journeyTitles = [
  "Nõuded digitaliseerimise teekaardile",
  "Hinnapakkumiste küsimine",
  "Hinnapakkumised ja tegevuskava",
  "Taotluse esitamine",
  "Taotluse hindamine",
  "Nõustamis-ja arendustegevuste läbiviimine",
  "Aruandluse esitamine",
  "Projekti muutmine",
];

const figmaJourney: BlockContentData = {
  title: "Projekti teekond",
  items: [
    {
      type: "rich",
      id: "rich-1",
      content:
        "<p>Enne taotluse esitamist vaata üle abikõlblikud tegevused, teekaardi nõuded, vajalikud lisad ja aruandluse kord.</p>",
    },
    {
      type: "alert",
      id: "alert-1",
      alertType: "info",
      content:
        "<p>Infotund toimus <strong>06.10.2025</strong>. Toetuse saamise aluseks on ajakohane digitaliseerimise teekaart.</p>",
    },
    ...journeyTitles.map((title, index) => ({
      type: "richCollapsible" as const,
      id: `collapsible-${index + 1}`,
      title,
      content: null,
    })),
  ],
  sidebarItems: [],
};

const full: BlockContentData = {
  ...figmaEligibility,
  items: [
    ...figmaEligibility.items,
    {
      type: "alert",
      id: "alert-1",
      alertType: "info",
      content: "<p>Infotund toimus <strong>06.10.2025</strong>.</p>",
    },
    {
      type: "richCollapsible",
      id: "collapsible-2",
      title: "Käenduse suurus",
      content: "<p>Käenduse suurus sõltub tehingu tingimustest.</p>",
    },
  ],
  sidebarItems: [
    ...figmaEligibility.sidebarItems.slice(0, 5),
    {
      type: "button",
      id: "button-1",
      button: {
        label: "Esita taotlus",
        appearance: "primary",
        iconLeft: null,
        iconRight: "Icon.LinkExternal",
        link: { type: "url", href: "https://eis.ee" },
      },
      description: "VKE ülempiir 25 mln €; suurettevõtjale kuni 2,25 mln €.",
    },
  ],
};

const minimal: BlockContentData = {
  title: "Hea teada",
  items: [{ type: "rich", id: "rich-1", content: "<p>EISi poolt pakutavad teenused võivad sisaldada riigiabi.</p>" }],
  sidebarItems: [],
};

export const blockContentMocks = { full, minimal, figmaEligibility, figmaJourney };
