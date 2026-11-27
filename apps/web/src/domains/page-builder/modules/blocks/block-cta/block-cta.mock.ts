import type { BlockCtaData } from "./block-cta.schema";

const full: BlockCtaData = {
  title: "Vajad abi?",
  content:
    "<p>Ei leidnud sobivat teenust? Võta meiega ühendust ja aitame leida sinu ettevõtte vajadustele sobiva lahenduse.</p>",
  buttons: [
    {
      label: "Võta ühendust",
      appearance: "primary",
      iconLeft: null,
      iconRight: null,
      link: { type: "action", action: "contact-popup" },
    },
    {
      label: "627 9700",
      appearance: "secondary",
      iconLeft: "Icon.Phone",
      iconRight: null,
      link: null,
    },
  ],
};

const figma: BlockCtaData = {
  ...full,
  buttons: full.buttons.map((button) => ({ ...button, link: null })),
};

const minimal: BlockCtaData = {
  title: "Vajad abi?",
  content: null,
  buttons: [],
};

export const blockCtaMocks = { full, minimal, figma };
