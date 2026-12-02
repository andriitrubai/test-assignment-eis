import "server-only";

import { serverEnv } from "@/infra/env/index.server";
import { readBody } from "@/shared/lib/http";

import { toPreviewCookie, toPreviewSession } from "../lib/page-preview-session";

export const pagePreviewBodyLimit = 8 * 1024;

const pageIdPattern = /^[1-9]\d{0,15}$/;

const formMediaType = "application/x-www-form-urlencoded";

const noStoreHeaders = {
  "cache-control": "no-store",
  "x-robots-tag": "noindex, nofollow",
};

const toTextResponse = (status: number, message: string): Response => {
  return new Response(message, {
    status,
    headers: { ...noStoreHeaders, "content-type": "text/plain; charset=utf-8" },
  });
};

const isFormRequest = (request: Request): boolean => {
  const mediaType = request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();

  return mediaType === formMediaType;
};

const isFromCms = (request: Request): boolean => {
  return request.headers.get("origin") === serverEnv.directusPublicUrl.origin;
};

export const createPagePreviewHandler = (now: () => number = Date.now) => {
  return async (request: Request, id: string): Promise<Response> => {
    if (!pageIdPattern.test(id)) {
      return toTextResponse(404, "Page not found");
    }

    if (!isFromCms(request)) {
      return toTextResponse(403, "Open the preview from the CMS");
    }

    if (!isFormRequest(request)) {
      return toTextResponse(415, "The preview request must be a form");
    }

    const text = await readBody(request, pagePreviewBodyLimit);

    if (text === null) {
      return toTextResponse(413, "The preview request is too large");
    }

    const session = toPreviewSession(new URLSearchParams(text), now());

    if (session === null) {
      return toTextResponse(400, "The preview token is not valid");
    }

    const webPublicUrl = serverEnv.webPublicUrl;
    const location = new URL(`/api/preview/pages/${id}`, webPublicUrl).href;

    return new Response(null, {
      status: 303,
      headers: {
        ...noStoreHeaders,
        location,
        "set-cookie": toPreviewCookie(session, webPublicUrl.protocol === "https:"),
      },
    });
  };
};

export const acceptPagePreview = createPagePreviewHandler();
