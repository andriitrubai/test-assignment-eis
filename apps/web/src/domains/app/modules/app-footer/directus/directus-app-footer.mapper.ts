import { toContentText } from "@/infra/directus";

import { compact, toAppIconLinks, toAppSocialLink } from "../../../mappers/directus-app-link.mapper";

import type { DirectusContentMapperContext } from "@/infra/directus";
import type { DirectusAppFooter, DirectusAppSocialLinks } from "../../../types/directus-app-settings.types";

export const toAppFooterData = (
  footer: DirectusAppFooter,
  socialLinks: DirectusAppSocialLinks,
  context: DirectusContentMapperContext,
) => {
  return {
    about: {
      title: toContentText(footer.column1_title),
      description: toContentText(footer.column1_content),
      contacts: toAppIconLinks(footer.column1_links, context),
    },
    columns: [
      { title: toContentText(footer.column2_title), links: toAppIconLinks(footer.column2_links, context) },
      { title: toContentText(footer.column3_title), links: toAppIconLinks(footer.column3_links, context) },
    ],
    socialLinks: compact(compact(socialLinks).map((junction) => junction.social_link_id)).map((link) =>
      toAppSocialLink(link, context),
    ),
    copyright: toContentText(footer.copyright),
    legalLinks: toAppIconLinks(footer.policies_links, context),
  };
};
