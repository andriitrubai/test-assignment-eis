import { toContentLink, toContentText } from "@/infra/directus";

import type { DirectusContentMapperContext } from "@/infra/directus";
import type {
  DirectusScaffoldIconLink,
  DirectusScaffoldIconLinkJunctions,
  DirectusScaffoldLabeledLink,
  DirectusScaffoldSocialLink,
} from "./types/directus-scaffold.types";

export const compact = <TItem>(items: readonly (TItem | null | undefined)[] | null | undefined): TItem[] => {
  return (items ?? []).filter((item): item is TItem => item !== null && item !== undefined);
};

export const toScaffoldLabeledLink = (link: DirectusScaffoldLabeledLink, context: DirectusContentMapperContext) => {
  return { label: toContentText(link.label), link: toContentLink(link.link, context) };
};

export const toScaffoldIconLink = (link: DirectusScaffoldIconLink, context: DirectusContentMapperContext) => {
  return {
    ...toScaffoldLabeledLink(link, context),
    iconLeft: toContentText(link.icon_left),
    iconRight: toContentText(link.icon_right),
  };
};

export const toScaffoldIconLinks = (
  junctions: DirectusScaffoldIconLinkJunctions,
  context: DirectusContentMapperContext,
) => {
  return compact(compact(junctions).map((junction) => junction.link_with_icon_id)).map((link) =>
    toScaffoldIconLink(link, context),
  );
};

export const toScaffoldSocialLink = (link: DirectusScaffoldSocialLink, context: DirectusContentMapperContext) => {
  return { ...toScaffoldLabeledLink(link, context), icon: toContentText(link.icon) };
};
