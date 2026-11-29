export interface SitePage {
  readonly name: string;
  readonly path: string;
  readonly lang: "et" | "en";
}

export const sitePages: readonly SitePage[] = [
  { name: "home", path: "/", lang: "et" },
  { name: "hub", path: "/teenused", lang: "et" },
  { name: "service loan guarantee", path: "/teenused/laenukaeendus", lang: "et" },
  { name: "service smart buyer", path: "/teenused/tark-tellija", lang: "et" },
  {
    name: "service digitalisation grant",
    path: "/teenused/digitaliseerimise-teekaardi-noustamis-ja-arendustegevuste-toetus",
    lang: "et",
  },
  { name: "english home", path: "/en", lang: "en" },
  { name: "contacts", path: "/meist/kontaktid", lang: "et" },
];
