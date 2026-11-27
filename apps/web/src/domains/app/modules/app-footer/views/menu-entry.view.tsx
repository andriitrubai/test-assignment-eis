import { Footer } from "@eis/dds-ui";

import { isExternalContentLink, toContentLinkHref } from "@/infra/content";

import type { AppIconLink } from "../../../schemas/app-link.schema";

export const MenuEntryView = ({ label, link }: AppIconLink) => {
  const href = toContentLinkHref(link);

  return href === null ? (
    <Footer.MenuItem isDisabled>{label}</Footer.MenuItem>
  ) : (
    <Footer.MenuItem href={href} external={isExternalContentLink(link)}>
      {label}
    </Footer.MenuItem>
  );
};
