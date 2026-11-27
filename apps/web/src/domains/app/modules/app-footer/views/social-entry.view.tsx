import { Footer } from "@eis/dds-ui";

import { ContentAsset } from "@/infra/content/index.server";
import { toContentLinkHref } from "@/infra/content";

import type { AppSocialLink } from "../../../schemas/app-link.schema";

export const SocialEntryView = ({ label, icon, link }: AppSocialLink) => {
  const href = toContentLinkHref(link);

  return (
    <Footer.SocialLink href={href ?? undefined} isDisabled={href === null} aria-label={label}>
      <ContentAsset name={icon} />
    </Footer.SocialLink>
  );
};
