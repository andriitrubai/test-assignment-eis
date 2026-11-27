import { toContentButton, toContentImage, toContentText } from "@/infra/directus";

import { compact, toAppIconLinks, toAppLabeledLink } from "../../../mappers/directus-app-link.mapper";

import type { DirectusContentMapperContext } from "@/infra/directus";
import type { DirectusAppNavbar, DirectusAppLogo } from "../../../types/directus-app-settings.types";

export const toAppNavbarData = (
  header: DirectusAppNavbar,
  logo: DirectusAppLogo,
  context: DirectusContentMapperContext,
) => {
  return {
    logo: toContentImage(logo),
    directions: compact(header.navigation).map((direction) => ({
      id: direction.id,
      label: toContentText(direction.label),
      action: direction.action_button ? toContentButton(direction.action_button, context) : null,
      items: compact(direction.children).map((item) => ({
        id: item.id,
        label: toContentText(item.label),
        groups: compact(item.children).map((group) => ({
          label: toContentText(group.group_label),
          links: compact(compact(group.links).map((junction) => junction.labeled_link_id)).map((link) =>
            toAppLabeledLink(link, context),
          ),
        })),
      })),
    })),
    topLinks: toAppIconLinks(header.right_side_links, context),
  };
};
