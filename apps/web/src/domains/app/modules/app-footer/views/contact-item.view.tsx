import { Footer } from "@eis/dds-ui";

import { ContentAsset } from "@/infra/content/index.server";
import { toContentLinkHref } from "@/infra/content";

import type { AppIconLink } from "../../../schemas/app-link.schema";

export const ContactItemView = ({ label, iconLeft, link }: AppIconLink) => {
  const href = toContentLinkHref(link);

  return (
    <Footer.Contact icon={iconLeft ? <ContentAsset name={iconLeft} /> : undefined}>
      {href === null ? label : <Footer.Link href={href}>{label}</Footer.Link>}
    </Footer.Contact>
  );
};
