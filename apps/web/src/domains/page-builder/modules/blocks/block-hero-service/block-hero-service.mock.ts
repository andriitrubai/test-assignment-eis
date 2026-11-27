import type { BlockHeroServiceData } from "./block-hero-service.schema";

const figma: BlockHeroServiceData = {
  breadcrumbs: [
    { title: "Ettevõte Eestis", href: "/" },
    { title: "Kasva ettevõttena", href: "/teenused" },
    {
      title: "Digitaliseerimise teekaardi nõustamis- ja arendustegevuste toetus",
      href: "/teenused/digitaliseerimise-teekaardi-toetus",
    },
  ],
  serviceType: "finding_financing",
  serviceStatus: "open",
  title: "Digitaliseerimise teekaardi nõustamis- ja arendustegevuste toetus",
  content:
    "<p>Toetame ettevõtete digitaliseerimise ja automatiseerimise arenduste elluviimist. Toetus on mõeldud ettevõttele, kellel on olemas digitaliseerimise teekaart ning kes soovib selles kavandatud tegevused ellu viia.</p>",
  buttons: [
    {
      label: "Esita taotlus",
      appearance: "primary",
      iconLeft: null,
      iconRight: "Icon.LinkExternal",
      link: null,
    },
  ],
};

const full: BlockHeroServiceData = {
  ...figma,
  buttons: [
    {
      label: "Esita taotlus",
      appearance: "primary",
      iconLeft: null,
      iconRight: "Icon.LinkExternal",
      link: { type: "url", href: "https://www.eis.ee" },
    },
    {
      label: "Esita aruanne",
      appearance: "secondary",
      iconLeft: null,
      iconRight: null,
      link: { type: "page", href: "/teenused" },
    },
  ],
};

const minimal: BlockHeroServiceData = {
  breadcrumbs: [],
  serviceType: null,
  serviceStatus: null,
  title: "Digitaliseerimise teekaardi nõustamis- ja arendustegevuste toetus",
  content: null,
  buttons: [],
};

export const blockHeroServiceMocks = { figma, full, minimal };
