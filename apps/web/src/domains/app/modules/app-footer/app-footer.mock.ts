import type { AppFooterData } from "./app-footer.schema";

const full: AppFooterData = {
  about: {
    title: "Estonia",
    description:
      "<p>Eesti on riik, kus säravad ideed kohtuvad tegutsemistahtega. Rikas kultuuripärand, pühendumus kestlikkusele ja digitaalne ühiskond teevad Eestist innovatsiooni ja iseseisva mõtlemise eestvedaja.</p>",
    contacts: [
      {
        label: "Tatari 1, 10116 Tallinn, Eesti",
        iconLeft: "Icon.LocationPin",
        iconRight: null,
        link: { type: "url", href: "https://maps.app.goo.gl/mkRudAtKuFujHdYMA" },
      },
      {
        label: "53 000 000  (E-R: 9.00-17.00)",
        iconLeft: "Icon.Phone",
        iconRight: null,
        link: { type: "url", href: "tel:53 000 000" },
      },
      {
        label: "info@estonia.ee",
        iconLeft: "Icon.Email",
        iconRight: null,
        link: { type: "url", href: "mailto:info@estonia.ee" },
      },
      { label: "Meist", iconLeft: "Icon.ArrowRight", iconRight: null, link: null },
    ],
  },
  columns: [
    {
      title: "Avasta",
      links: [
        { label: "Ülevaade", iconLeft: null, iconRight: "Icon.ArrowRight", link: { type: "page", href: "/ulevaade" } },
        { label: "Ettevõtlus", iconLeft: null, iconRight: "Icon.ArrowRight", link: null },
        { label: "Töö ja õpingud", iconLeft: null, iconRight: "Icon.ArrowRight", link: null },
        { label: "Külasta Eestit", iconLeft: null, iconRight: "Icon.ArrowRight", link: null },
        { label: "Lood", iconLeft: null, iconRight: "Icon.ArrowRight", link: null },
      ],
    },
    {
      title: "Avasta Eestit",
      links: [
        {
          label: "Eesti",
          iconLeft: null,
          iconRight: "Icon.LinkExternal",
          link: { type: "url", href: "https://e-estonia.com/" },
        },
        {
          label: "Visit Estonia",
          iconLeft: null,
          iconRight: "Icon.LinkExternal",
          link: { type: "url", href: "https://visitestonia.com" },
        },
        {
          label: "e-Residency",
          iconLeft: null,
          iconRight: "Icon.LinkExternal",
          link: { type: "url", href: "https://www.e-resident.gov.ee/" },
        },
        {
          label: "Work in Estonia",
          iconLeft: null,
          iconRight: "Icon.LinkExternal",
          link: { type: "url", href: "https://workinestonia.com/" },
        },
        {
          label: "Trade in Estonia",
          iconLeft: null,
          iconRight: "Icon.LinkExternal",
          link: { type: "url", href: "https://tradewithestonia.com/" },
        },
      ],
    },
  ],
  socialLinks: [
    {
      label: "LinkedIn",
      icon: "Icon.SocialLinkedin",
      link: { type: "url", href: "https://www.linkedin.com/company/enterprise-estonia/" },
    },
    {
      label: "Facebook",
      icon: "Icon.SocialFacebook",
      link: { type: "url", href: "https://www.facebook.com/EnterpriseEstonia/" },
    },
    {
      label: "YouTube",
      icon: "Icon.SocialYoutube",
      link: { type: "url", href: "https://www.youtube.com/user/EnterpriseEstonia" },
    },
  ],
  copyright: '<p>Haldab Ettevõtluse ja <a href="/">Innovatsiooni Sihtasutus</a>.</p>',
  legalLinks: [
    { label: "Kasutustingimused", iconLeft: null, iconRight: null, link: null },
    {
      label: "Privaatsuspoliitika",
      iconLeft: null,
      iconRight: null,
      link: { type: "page", href: "/privaatsuspoliitika" },
    },
    {
      label: "Küpsiste kasutamise põhimõtted",
      iconLeft: null,
      iconRight: null,
      link: { type: "page", href: "/kupsised" },
    },
  ],
};

const minimal: AppFooterData = {
  about: { title: "Estonia", description: null, contacts: [] },
  columns: [],
  socialLinks: [],
  copyright: null,
  legalLinks: [],
};

export const appFooterMocks = { full, minimal };
