import type { BlockHeroWithNumbersData } from "./block-hero-with-numbers.schema";

const figma: BlockHeroWithNumbersData = {
  breadcrumbs: [
    { title: "Ettevõte Eestis", href: "/" },
    { title: "Kasva ettevõttena", href: "/teenused" },
  ],
  title: "Kasva ettevõttena",
  content: "<p>Sea ambitsioonikaid eesmärke, õpi uusi oskusi ja vii oma projektid edukalt ellu.</p>",
  image: { src: "/api/assets/cb70190a-417b-4594-8dcf-a4f10246fc74", width: 1280, height: 854 },
  buttons: [
    {
      label: "Leia sobiv teenus",
      appearance: "primary",
      iconLeft: null,
      iconRight: "Icon.ArrowDown",
      link: null,
    },
  ],
  items: [
    { title: "215", description: "Uut toodet meie arendusprogrammi abil turule toodud." },
    { title: "37", description: "Ettevõtet kasvatas meie abiga oma võimekust." },
    { title: "52 mln €", description: "Kokku välja antud toetuste summa." },
  ],
};

const minimal: BlockHeroWithNumbersData = {
  breadcrumbs: [],
  title: "Kasva ettevõttena",
  content: null,
  image: null,
  buttons: [],
  items: [],
};

export const blockHeroWithNumbersMocks = { figma, minimal };
