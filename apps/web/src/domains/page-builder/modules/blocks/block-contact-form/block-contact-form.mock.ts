import type { BlockContactFormData, BlockContactFormItem } from "./block-contact-form.schema";

const customerService: BlockContactFormItem = {
  title: "Klienditeenindus",
  description: "Digitaliseerimise, automatiseerimise ja küberturvalisuse teemaline nõustamine.",
  links: [
    { label: "627 9700", link: { type: "phone", href: "tel:6279700" }, iconLeft: "Icon.Phone", iconRight: null },
    {
      label: "klienditeenindus@eis.ee",
      link: { type: "email", href: "mailto:klienditeenindus@eis.ee" },
      iconLeft: null,
      iconRight: "Icon.ArrowRight",
    },
  ],
};

const consultant = (name: string, phone: string, email: string): BlockContactFormItem => ({
  title: name,
  description: "Ärikonsultant",
  links: [
    {
      label: phone,
      link: { type: "phone", href: `tel:${phone.replace(/\s+/g, "")}` },
      iconLeft: "Icon.Phone",
      iconRight: null,
    },
    { label: email, link: { type: "email", href: `mailto:${email}` }, iconLeft: null, iconRight: "Icon.ArrowRight" },
  ],
});

const full: BlockContactFormData = {
  title: "Võta ühendust",
  content: "<p>Kirjuta ettevõtte nimi, plaanitavad tegevused, investeeringu vajadus ning lühike ülevaade ideest.</p>",
  formTitle:
    "Kirjelda oma vajadust või eesmärki ning täpsusta, milliste tingimuste kohta soovid infot. Nii saame sind paremini aidata.",
  items: [customerService],
};

const multipleContacts: BlockContactFormData = {
  title: "Kui teil on küsimusi, võtke meiega ühendust",
  content: null,
  formTitle: "Vorm on mõeldud ainult küsimuste esitamiseks.",
  items: [
    consultant("Tiina Kalme", "+372 667 4119", "tiina.kalme@eis.ee"),
    consultant("Marek Tiivel", "+372 667 4103", "marek.tiivel@eis.ee"),
    consultant("Argo Suurkask", "+372 667 4148", "argo.suurkask@eis.ee"),
    consultant("Jaak Tikko", "+372 667 4107", "jaak.tikko@eis.ee"),
  ],
};

const minimal: BlockContactFormData = {
  title: "Võta ühendust",
  content: null,
  formTitle: null,
  items: [],
};

const figma: BlockContactFormData = full;

export const blockContactFormMocks = { full, multipleContacts, minimal, figma };
