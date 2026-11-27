import type { BlockAttachmentsData, BlockAttachmentsFileData } from "./block-attachments.schema";

const toFile = (name: string, format: string, id: string): BlockAttachmentsFileData => ({
  type: "file",
  name,
  href: `/api/assets/${id}?download=true`,
  format,
  size: 135_168,
  date: "2025-11-03T10:00:00.000Z",
});

const content =
  "<p>Enne taotluse esitamist vaata üle abikõlblikud tegevused, teekaardi nõuded, vajalikud lisad ja aruandluse kord.</p>";

const figma: BlockAttachmentsData = {
  title: "Dokumendid ja materjalid",
  content,
  items: [
    toFile("Infotunni slaidid.pdf", "PDF", "1d68cc62-ab89-4486-a745-f639d7ddc1f7"),
    toFile("Digitaliseerimise teekaardi hea tava.pdf", "PDF", "e3782594-ccb3-4a22-8864-b34a03350168"),
    toFile("Tegevuskava ja eelarve vorm.xlsx", "XLSX", "466ec15d-5064-43ef-8f72-cd5538e47f19"),
    toFile("Tegevuskava ja eelarve vorm.xlsx", "XLSX", "dbdcba6a-9f7d-4748-877c-d6e177835235"),
    toFile("Kontserniskeemi vorm.xlsx", "XLSX", "0470453d-bf2b-4530-8612-2ec2755049aa"),
    toFile("Volikirja näidis.docx", "DOCX", "7a54b40e-6c36-4e2a-982a-4aead8b96ef5"),
    toFile("Taotlusvormi naidis.pdf", "PDF", "8e8f44e3-4b5e-40cd-b62f-d52f65ad835e"),
    toFile("Juhend kindlasummalise makse sisestamiseks.pdf", "PDF", "dfcf8695-846b-4fdc-a306-98809a312fb3"),
    toFile("Esita aruanne.pdf", "PDF", "cbaa54f3-44cd-4e15-a138-8dbcb123d4ee"),
    toFile("Muutmistaotluse vorm.docx", "DOCX", "4fa64155-9dcf-451d-b958-b7bcdb442166"),
  ],
};

const withLinks: BlockAttachmentsData = {
  title: "Dokumendid ja materjalid",
  content: "<p>Enne taotluse esitamist tutvuge dokumentidega.</p>",
  items: [
    toFile("Laenukäenduse tingimused.pdf", "PDF", "8c915548-bf21-4794-854f-345df24312bb"),
    {
      type: "file",
      name: "Laenukäenduse tingimused",
      href: "/api/assets/e2b28c20-edb9-48f7-b0c7-23b34efec762?download=true",
      format: null,
      size: 2_516_582,
      date: null,
    },
    { type: "link", label: "Laenukäenduse taotlusvorm", link: { type: "url", href: "https://www.eis.ee" } },
    { type: "link", label: "Laenukäenduse teenusleht", link: { type: "page", href: "/et/laenukaendus" } },
    { type: "link", label: "Link puudub", link: null },
  ],
};

const minimal: BlockAttachmentsData = {
  title: "Dokumendid",
  content: null,
  items: [],
};

export const blockAttachmentsMocks = { figma, withLinks, minimal };
