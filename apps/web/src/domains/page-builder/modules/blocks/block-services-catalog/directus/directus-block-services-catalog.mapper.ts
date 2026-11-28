import { toContentText } from "@/infra/directus";

import { isServiceStatus, isServiceTargetGroup, isServiceType } from "../lib/services-catalog-options";

import type { BlockServicesCatalogServiceData } from "../block-services-catalog.schema";
import type { Block } from "../../../../models/block.model";
import type {
  DirectusBlockMapper,
  DirectusBlockServicesCatalog,
  DirectusServicesCatalogResponse,
} from "../../../../types/directus-page-blocks.types";
import type { DirectusContentMapperContext } from "@/infra/directus";

const blockKey = "block-services-catalog";

type DirectusServicePage = DirectusServicesCatalogResponse["pages"][number];

const toKeyInfoLines = (value: string | null | undefined): string[] => {
  return (value ?? "").split(/\r?\n/).flatMap((line) => toContentText(line) ?? []);
};

export const toBlockServicesCatalogData: DirectusBlockMapper<DirectusBlockServicesCatalog> = (item) => {
  return {
    title: toContentText(item.title),
    content: toContentText(item.content),
    services: [],
  };
};

const toService = (
  page: DirectusServicePage,
  context: DirectusContentMapperContext,
): BlockServicesCatalogServiceData | null => {
  const details = page.service_details;
  const title = toContentText(page.translations?.[0]?.title);
  const href = context.resolvePagePath(page.id, context.locale);

  if (!details || title === null || href === null) {
    return null;
  }

  const { status, service_type: serviceType, target_group: targetGroup } = details;
  const translation = details.translations?.[0];

  if (!isServiceStatus(status) || !isServiceType(serviceType) || !isServiceTargetGroup(targetGroup)) {
    return null;
  }

  return {
    id: page.id,
    title,
    description: toContentText(translation?.short_description),
    href,
    icon: toContentText(details.icon),
    status,
    serviceType,
    targetGroup,
    meta: toKeyInfoLines(translation?.key_info),
  };
};

export const toServicesCatalogServices = (
  response: DirectusServicesCatalogResponse,
  context: DirectusContentMapperContext,
): BlockServicesCatalogServiceData[] => {
  return response.pages.flatMap((page) => toService(page, context) ?? []);
};

export const hasServicesCatalog = (blocks: readonly Block[]): boolean => {
  return blocks.some((block) => block.key === blockKey);
};

export const withServicesCatalog = (
  blocks: readonly Block[],
  services: readonly BlockServicesCatalogServiceData[],
): Block[] => {
  return blocks.map((block) =>
    block.key === blockKey ? { ...block, data: { ...(block.data as object), services } } : block,
  );
};
