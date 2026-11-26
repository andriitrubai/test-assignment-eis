import { isDirectusAssetId, toDirectusAssetPath } from "./directus-assets";

import type { DirectusContentImage } from "./directus-content.types";

export const toContentImage = (file: DirectusContentImage | null | undefined) => {
  if (!file || !isDirectusAssetId(file.id)) {
    return null;
  }

  return { src: toDirectusAssetPath(file.id), width: file.width, height: file.height };
};
