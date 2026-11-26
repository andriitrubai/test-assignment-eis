import { toContentButton, toContentImage, toContentText } from "@/infra/directus";

import { compact, toScaffoldIconLinks, toScaffoldLabeledLink } from "../directus-scaffold-link.mapper";

import type { DirectusContentMapperContext } from "@/infra/directus";
import type { DirectusAppNavbar, DirectusScaffoldLogo } from "../types/directus-scaffold.types";

export const toAppNavbarData = (
  header: DirectusAppNavbar,
  logo: DirectusScaffoldLogo,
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
            toScaffoldLabeledLink(link, context),
          ),
        })),
      })),
    })),
    topLinks: toScaffoldIconLinks(header.right_side_links, context),
  };
};
