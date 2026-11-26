import { toContentLink } from "./directus-content-link.mapper";
import { toContentText } from "./directus-content-text.mapper";

import type { DirectusContentButton, DirectusContentMapperContext } from "./directus-content.types";

type DirectusContentButtonJunction = { button_id: DirectusContentButton | null } | null;

export const toContentButton = (button: DirectusContentButton, context: DirectusContentMapperContext) => {
  return {
    label: toContentText(button.label),
    appearance: button.appearance,
    iconLeft: toContentText(button.icon_left),
    iconRight: toContentText(button.icon_right),
    link: toContentLink(button.link, context),
  };
};

export const toContentButtons = (
  junctions: readonly DirectusContentButtonJunction[] | null | undefined,
  context: DirectusContentMapperContext,
) => {
  return (junctions ?? []).flatMap((junction) =>
    junction?.button_id ? [toContentButton(junction.button_id, context)] : [],
  );
};
