export const directusAssetsPath = "/assets";

export const directusAssetProxyPath = "/api/assets";

export const directusAssetFormats = ["auto", "jpg", "png", "webp", "tiff"] as const;

export const directusAssetFits = ["cover", "contain", "inside", "outside"] as const;

export type DirectusAssetTransform = {
  width?: number;
  height?: number;
  quality?: number;
  withoutEnlargement?: boolean;
  format?: (typeof directusAssetFormats)[number];
  fit?: (typeof directusAssetFits)[number];
  download?: boolean;
};

const assetIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const isDirectusAssetId = (value: string): boolean => assetIdPattern.test(value);

const toSearch = (transform: DirectusAssetTransform): string => {
  const params = new URLSearchParams();

  for (const key of ["width", "height", "quality", "withoutEnlargement", "format", "fit"] as const) {
    const value = transform[key];

    if (value !== undefined) {
      params.set(key, String(value));
    }
  }

  if (transform.download === true) {
    params.set("download", "true");
  }

  const search = params.toString();

  return search === "" ? "" : `?${search}`;
};

export const toDirectusAssetPath = (assetId: string, transform: DirectusAssetTransform = {}): string => {
  if (!isDirectusAssetId(assetId)) {
    throw new Error(`"${assetId}" is not an asset id.`);
  }

  return `${directusAssetProxyPath}/${assetId}${toSearch(transform)}`;
};

const isIntegerBetween = (value: string, min: number, max: number): boolean => {
  return /^[0-9]+$/.test(value) && Number(value) >= min && Number(value) <= max;
};

const maxAssetSide = 8192;

const transformParamChecks: Record<keyof DirectusAssetTransform, (value: string) => boolean> = {
  width: (value) => isIntegerBetween(value, 1, maxAssetSide),
  height: (value) => isIntegerBetween(value, 1, maxAssetSide),
  quality: (value) => isIntegerBetween(value, 1, 100),
  withoutEnlargement: (value) => value === "true" || value === "false",
  format: (value) => (directusAssetFormats as readonly string[]).includes(value),
  fit: (value) => (directusAssetFits as readonly string[]).includes(value),
  download: (value) => value === "true",
};

export const isDirectusAssetDownload = (params: URLSearchParams): boolean => params.get("download") === "true";

export const toDirectusAssetSearch = (params: URLSearchParams): string => {
  const allowed = new URLSearchParams();

  for (const [key, isValid] of Object.entries(transformParamChecks)) {
    const value = params.get(key);

    if (value !== null && isValid(value)) {
      allowed.set(key, value);
    }
  }

  return allowed.toString();
};

export const toDirectusAssetUrl = (directusUrl: URL, assetId: string, search: string): string => {
  const url = new URL(`${directusAssetsPath}/${assetId}`, directusUrl);

  url.search = search;

  return url.href;
};
