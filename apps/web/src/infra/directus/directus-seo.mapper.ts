import { isDirectusAssetId, toDirectusAssetPath } from "./directus-assets";

import type { SeoFields } from "@/infra/content";

const emptySeoFields: SeoFields = { title: null, description: null, imageUrl: null, noIndex: false, noFollow: false };

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null && !Array.isArray(value);
};

const toText = (value: unknown): string | null => {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : null;
};

const toAssetUrl = (value: unknown): string | null => {
  const text = toText(value);

  return text !== null && isDirectusAssetId(text) ? toDirectusAssetPath(text) : null;
};

export const toSeoFields = (seo: unknown): SeoFields => {
  if (!isRecord(seo)) {
    return emptySeoFields;
  }

  return {
    title: toText(seo["title"]),
    description: toText(seo["meta_description"]),
    imageUrl: toAssetUrl(seo["og_image"]),
    noIndex: seo["no_index"] === true,
    noFollow: seo["no_follow"] === true,
  };
};
