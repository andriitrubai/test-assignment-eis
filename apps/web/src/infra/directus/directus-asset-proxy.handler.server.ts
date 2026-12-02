import "server-only";

import { serverEnv } from "@/infra/env/index.server";

import { toWebsiteAuthHeaders } from "./directus-auth.server";
import {
  isDirectusAssetDownload,
  isDirectusAssetId,
  toDirectusAssetSearch,
  toDirectusAssetUrl,
} from "./directus-assets";

const upstreamTimeout = 15_000;

const forwardedRequestHeaders = ["accept", "if-none-match", "if-modified-since"];

const returnedResponseHeaders = ["content-type", "content-length", "cache-control", "etag", "last-modified", "vary"];

const returnedDownloadHeaders = [...returnedResponseHeaders, "content-disposition"];

const scriptableDocumentTypes = new Set([
  "image/svg+xml",
  "text/html",
  "application/xhtml+xml",
  "text/xml",
  "application/xml",
]);

const sandboxPolicy = "default-src 'none'; style-src 'unsafe-inline'; sandbox";

const isScriptableDocument = (contentType: string | null): boolean => {
  const mediaType = contentType?.split(";")[0]?.trim().toLowerCase();

  return mediaType !== undefined && scriptableDocumentTypes.has(mediaType);
};

const toAssetHeaders = (upstream: Headers, names: readonly string[]): Headers => {
  const headers = copyHeaders(upstream, names);
  headers.set("x-content-type-options", "nosniff");

  if (isScriptableDocument(upstream.get("content-type"))) {
    headers.set("content-security-policy", sandboxPolicy);
  }

  return headers;
};

const copyHeaders = (source: Headers, names: readonly string[]): Headers => {
  const headers = new Headers();

  for (const name of names) {
    const value = source.get(name);

    if (value !== null) {
      headers.set(name, value);
    }
  }

  return headers;
};

const toErrorResponse = (status: number, message: string): Response => {
  return Response.json({ errors: [{ message }] }, { status });
};

const toUpstreamHeaders = (source: Headers): Headers => {
  const headers = copyHeaders(source, forwardedRequestHeaders);

  for (const [name, value] of Object.entries(toWebsiteAuthHeaders())) {
    headers.set(name, value);
  }

  return headers;
};

export const proxyDirectusAsset = async (request: Request, assetId: string): Promise<Response> => {
  if (!isDirectusAssetId(assetId)) {
    return toErrorResponse(400, "The asset id is not valid");
  }

  const params = new URL(request.url).searchParams;
  const search = toDirectusAssetSearch(params);
  const returnedHeaders = isDirectusAssetDownload(params) ? returnedDownloadHeaders : returnedResponseHeaders;

  try {
    const upstream = await fetch(toDirectusAssetUrl(serverEnv.directusUrl, assetId, search), {
      headers: toUpstreamHeaders(request.headers),
      cache: "no-store",
      signal: AbortSignal.timeout(upstreamTimeout),
    });

    return new Response(upstream.body, {
      status: upstream.status,
      headers: toAssetHeaders(upstream.headers, returnedHeaders),
    });
  } catch {
    return toErrorResponse(502, "The CMS did not answer");
  }
};
