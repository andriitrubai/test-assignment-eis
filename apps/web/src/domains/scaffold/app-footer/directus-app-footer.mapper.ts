import { toContentText } from "@/infra/directus";

import { compact, toScaffoldIconLinks, toScaffoldSocialLink } from "../directus-scaffold-link.mapper";

import type { DirectusContentMapperContext } from "@/infra/directus";
import type { DirectusAppFooter, DirectusScaffoldSocialLinks } from "../types/directus-scaffold.types";

export const toAppFooterData = (
  footer: DirectusAppFooter,
  socialLinks: DirectusScaffoldSocialLinks,
  context: DirectusContentMapperContext,
) => {
  return {
    about: {
      title: toContentText(footer.column1_title),
      description: toContentText(footer.column1_content),
      contacts: toScaffoldIconLinks(footer.column1_links, context),
    },
    columns: [
      { title: toContentText(footer.column2_title), links: toScaffoldIconLinks(footer.column2_links, context) },
      { title: toContentText(footer.column3_title), links: toScaffoldIconLinks(footer.column3_links, context) },
    ],
    socialLinks: compact(compact(socialLinks).map((junction) => junction.social_link_id)).map((link) =>
      toScaffoldSocialLink(link, context),
    ),
    copyright: toContentText(footer.copyright),
    legalLinks: toScaffoldIconLinks(footer.policies_links, context),
  };
};
