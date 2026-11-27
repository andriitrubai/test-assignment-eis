import type { AppNavbarData } from "./app-navbar.schema";

const logoSrc = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="103" height="48" viewBox="0 0 103 48"><text x="0" y="36" font-family="sans-serif" font-size="36" font-weight="700" fill="#323334">EIS</text></svg>',
)}`;

const contactButton = {
  label: "Võta ühendust",
  appearance: "primary",
  iconLeft: null,
  iconRight: "Icon.ArrowRight",
  link: { type: "action", action: "contact-popup" },
} satisfies NonNullable<AppNavbarData["directions"][number]["action"]>;

const full: AppNavbarData = {
  logo: { src: logoSrc, width: 103, height: 48 },
  directions: [
    {
      id: "3",
      label: "Ettevõte Eestis",
      action: contactButton,
      items: [
        {
          id: "4",
          label: "Võimalused",
          groups: [
            {
              label: "Tüübi järgi",
              links: [
                { label: "Teadmiste arendamine", link: { type: "page", href: "/teadmiste-arendamine" } },
                { label: "Oskuste edendamine", link: { type: "page", href: "/oskuste-edendamine" } },
                { label: "Finantseerimise leidmine", link: null },
              ],
            },
            {
              label: "Ärilise eesmärgi järgi",
              links: [
                { label: "Kasvada ettevõttena", link: { type: "page", href: "/kasva-ettevottena" } },
                { label: "Laieneda uutele turgudele", link: { type: "page", href: "/laieneda-uutele-turgudele" } },
                { label: "Innoveerida ja kaitsta äri", link: null },
                { label: "Muutuda kestlikumaks", link: null },
              ],
            },
            {
              label: "Eesti tegevussuunad",
              links: [
                { label: "Fookusvaldkonnad", link: null },
                { label: "Kaitsetööstus", link: null },
              ],
            },
          ],
        },
        {
          id: "5",
          label: "Meist",
          groups: [
            {
              label: "Meist",
              links: [
                { label: "Kontaktid", link: { type: "page", href: "/kontaktid" } },
                { label: "Millega tegeleme", link: null },
                { label: "Toetatud projektid", link: null },
                { label: "Tule meile tööle", link: { type: "url", href: "https://eis.ee/karjaar" } },
              ],
            },
            {
              label: "Tütar- ja sidusettevõtted",
              links: [
                { label: "KredEx Krediidikindlustus", link: { type: "url", href: "https://www.kredex.ee" } },
                { label: "SmartCap", link: { type: "url", href: "https://smartcap.ee" } },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "4",
      label: "Eluase Eestis",
      action: contactButton,
      items: [
        {
          id: "6",
          label: "Võimalused",
          groups: [
            {
              label: "Rahastus",
              links: [
                { label: "Eraisikule", link: null },
                { label: "Korteriühistule", link: null },
                { label: "Kohalikule omavalitsusele", link: null },
              ],
            },
            {
              label: "Uuringud",
              links: [
                { label: "Olemasolevate hoonete energiatõhusus", link: null },
                { label: "Uute hoonete energiatõhusus", link: null },
              ],
            },
          ],
        },
      ],
    },
  ],
  topLinks: [
    { label: "Ligipääsetavus", iconLeft: null, iconRight: null, link: { type: "page", href: "/ligipaasetavus" } },
  ],
};

const minimal: AppNavbarData = {
  logo: null,
  directions: [{ id: "1", label: "Ettevõte Eestis", action: null, items: [] }],
  topLinks: [],
};

export const appNavbarMocks = { full, minimal };
