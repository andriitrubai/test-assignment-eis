import type { BlockTextCardsData } from "./block-text-cards.schema";

const full: BlockTextCardsData = {
  title: "Teenused ja toetused",
  content:
    "<p>Tutvu rahastusvõimaluste, nõustamise ja teenustega, mis aitavad sinu ettevõttel kasvada, uuendada ja välisturgudele laieneda.</p>",
  items: [
    {
      title: "Laenukäendus",
      description: "Käenduse summa kuni 25 mln € · kuni 80% kohustusest",
      link: { type: "page", href: "/laenukaendus" },
    },
    {
      title: "Digitaliseerimise teekaardi nõustamis- ja arendustegevuste toetus",
      description: "Toetuse maksimaalne suurus: 35 000 €",
      link: { type: "url", href: "https://eis.ee" },
    },
    {
      title: "Tark tellija",
      description: "Videod ja praktilised juhendid IT-lahenduste tellimiseks",
      link: null,
    },
  ],
  buttons: [
    {
      label: "Kõik teenused",
      appearance: "primary",
      iconLeft: null,
      iconRight: null,
      link: { type: "page", href: "/teenused" },
    },
    {
      label: "Küsi nõu",
      appearance: "secondary",
      iconLeft: null,
      iconRight: null,
      link: { type: "action", action: "contact-popup" },
    },
  ],
};

const minimal: BlockTextCardsData = {
  title: "Teenused ja toetused",
  content: null,
  items: [],
  buttons: [],
};

const figma: BlockTextCardsData = {
  title: "Teenused ja toetused",
  content:
    "<p>Tutvu rahastusvõimaluste, nõustamise ja teenustega, mis aitavad sinu ettevõttel kasvada, uuendada ja välisturgudele laieneda.</p>",
  items: [
    { title: "Laenukäendus", description: "Käenduse summa kuni 25 mln € · kuni 80% kohustusest", link: null },
    {
      title: "Digitaliseerimise teekaardi nõustamis- ja arendustegevuste toetus",
      description: "Toetuse maksimaalne suurus: 35 000 €",
      link: null,
    },
    { title: "Tark tellija", description: "Videod ja praktilised juhendid IT-lahenduste tellimiseks", link: null },
  ],
  buttons: [
    { label: "Kõik teenused", appearance: "primary", iconLeft: null, iconRight: null, link: null },
    { label: "Küsi nõu", appearance: "secondary", iconLeft: null, iconRight: null, link: null },
  ],
};

export const blockTextCardsMocks = { full, minimal, figma };
