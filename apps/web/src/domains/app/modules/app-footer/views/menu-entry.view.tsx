import { Footer, Typography } from "@eis/dds-ui";

import { isExternalContentLink, toContentLinkHref } from "@/infra/content";

import type { AppIconLink } from "../../../schemas/app-link.schema";

export const MenuEntryView = ({ label, link }: AppIconLink) => {
  const href = toContentLinkHref(link);

  return href === null ? (
    <li>
      <Typography.Text component="span" size="base">
        {label}
      </Typography.Text>
    </li>
  ) : (
    <Footer.MenuItem href={href} external={isExternalContentLink(link)}>
      {label}
    </Footer.MenuItem>
  );
};
