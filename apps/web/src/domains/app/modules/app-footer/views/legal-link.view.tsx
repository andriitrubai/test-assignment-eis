import { Footer } from "@eis/dds-ui";

import { toContentLinkHref } from "@/infra/content";

import type { AppLabeledLink } from "../../../schemas/app-link.schema";

export const LegalLinkView = ({ label, link }: AppLabeledLink) => {
  const href = toContentLinkHref(link);

  return href === null ? <span>{label}</span> : <Footer.Link href={href}>{label}</Footer.Link>;
};
