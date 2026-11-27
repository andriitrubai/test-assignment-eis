import { toContentLink, toContentText } from "@/infra/directus";

import type { DirectusContentMapperContext } from "@/infra/directus";
import type {
  DirectusAppIconLink,
  DirectusAppIconLinkJunctions,
  DirectusAppLabeledLink,
  DirectusAppSocialLink,
} from "../types/directus-app-settings.types";

export const compact = <TItem>(items: readonly (TItem | null | undefined)[] | null | undefined): TItem[] => {
  return (items ?? []).filter((item): item is TItem => item !== null && item !== undefined);
};

export const toAppLabeledLink = (link: DirectusAppLabeledLink, context: DirectusContentMapperContext) => {
  return { label: toContentText(link.label), link: toContentLink(link.link, context) };
};

export const toAppIconLink = (link: DirectusAppIconLink, context: DirectusContentMapperContext) => {
  return {
    ...toAppLabeledLink(link, context),
    iconLeft: toContentText(link.icon_left),
    iconRight: toContentText(link.icon_right),
  };
};

export const toAppIconLinks = (junctions: DirectusAppIconLinkJunctions, context: DirectusContentMapperContext) => {
  return compact(compact(junctions).map((junction) => junction.link_with_icon_id)).map((link) =>
    toAppIconLink(link, context),
  );
};

export const toAppSocialLink = (link: DirectusAppSocialLink, context: DirectusContentMapperContext) => {
  return { ...toAppLabeledLink(link, context), icon: toContentText(link.icon) };
};
