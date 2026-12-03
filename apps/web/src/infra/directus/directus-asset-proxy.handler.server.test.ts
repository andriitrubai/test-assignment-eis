import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { proxyDirectusAsset } from "./directus-asset-proxy.handler.server";

const assetId = "f755613b-9954-4e3a-8580-aadad25713a7";

const toRequest = (search = "", headers: Record<string, string> = {}): Request => {
  return new Request(`http://localhost:3000/api/assets/${assetId}${search}`, { headers });
};

const stubFetch = (response: () => Response) => {
  const fetchMock = vi.fn<typeof fetch>(() => Promise.resolve(response()));

  vi.stubGlobal("fetch", fetchMock);

  return fetchMock;
};

const sentHeaders = (fetchMock: ReturnType<typeof stubFetch>): Headers => {
  return new Headers(fetchMock.mock.calls[0]?.[1]?.headers);
};

beforeEach(() => {
  vi.stubEnv("DIRECTUS_URL", "http://cms:8055");
  vi.stubEnv("WEBSITE_TOKEN", "website-token");
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("proxyDirectusAsset", () => {
  it("requests the asset from Directus and returns its body and headers", async () => {
    const fetchMock = stubFetch(
      () =>
        new Response("image-bytes", {
          status: 200,
          headers: {
            "content-type": "image/webp",
            "cache-control": "max-age=2592000, public",
            etag: 'W/"abc"',
            "set-cookie": "directus_session=1",
            "x-powered-by": "Directus",
          },
        }),
    );

    const response = await proxyDirectusAsset(toRequest(), assetId);

    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock.mock.calls[0]?.[0]).toBe(`http://cms:8055/assets/${assetId}`);
    expect(response.status).toBe(200);
    expect(await response.text()).toBe("image-bytes");
    expect(response.headers.get("content-type")).toBe("image/webp");
    expect(response.headers.get("cache-control")).toBe("max-age=2592000, public");
    expect(response.headers.get("etag")).toBe('W/"abc"');
    expect(response.headers.get("set-cookie")).toBeNull();
    expect(response.headers.get("x-powered-by")).toBeNull();
  });

  it("sandboxes documents that can run scripts", async () => {
    const sandbox = "default-src 'none'; style-src 'unsafe-inline'; sandbox";

    for (const contentType of [
      "image/svg+xml",
      "image/svg+xml; charset=utf-8",
      "IMAGE/SVG+XML",
      "text/html; charset=utf-8",
      "application/xhtml+xml",
      "text/xml",
      "application/xml",
    ]) {
      stubFetch(() => new Response("<svg/>", { status: 200, headers: { "content-type": contentType } }));

      const response = await proxyDirectusAsset(toRequest(), assetId);

      expect(response.headers.get("content-security-policy"), contentType).toBe(sandbox);
    }
  });

  it("does not sandbox images and documents that cannot run scripts", async () => {
    for (const contentType of ["image/jpeg", "image/webp", "application/pdf", "application/octet-stream"]) {
      stubFetch(() => new Response("bytes", { status: 200, headers: { "content-type": contentType } }));

      const response = await proxyDirectusAsset(toRequest(), assetId);

      expect(response.headers.get("content-security-policy"), contentType).toBeNull();
    }
  });

  it("marks every asset response as nosniff", async () => {
    stubFetch(() => new Response("bytes", { status: 200, headers: { "content-type": "image/png" } }));
    expect((await proxyDirectusAsset(toRequest(), assetId)).headers.get("x-content-type-options")).toBe("nosniff");

    stubFetch(() => new Response("bytes", { status: 200 }));
    expect((await proxyDirectusAsset(toRequest(), assetId)).headers.get("x-content-type-options")).toBe("nosniff");
  });

  it("forwards the allowed transform parameters and drops the others", async () => {
    const fetchMock = stubFetch(() => new Response("", { status: 200 }));

    await proxyDirectusAsset(toRequest("?width=640&format=webp&access_token=secret&quality=500"), assetId);

    expect(fetchMock.mock.calls[0]?.[0]).toBe(`http://cms:8055/assets/${assetId}?width=640&format=webp`);
  });

  it("returns content-disposition only for a download", async () => {
    const respond = () =>
      new Response("file-bytes", {
        status: 200,
        headers: {
          "content-type": "application/pdf",
          "content-disposition": 'attachment; filename="Infotunni slaidid.pdf"',
        },
      });

    const fetchMock = stubFetch(respond);
    const download = await proxyDirectusAsset(toRequest("?download=true"), assetId);

    expect(fetchMock.mock.calls[0]?.[0]).toBe(`http://cms:8055/assets/${assetId}?download=true`);
    expect(download.headers.get("content-disposition")).toBe('attachment; filename="Infotunni slaidid.pdf"');

    const inlineFetchMock = stubFetch(respond);
    const inline = await proxyDirectusAsset(toRequest(), assetId);

    expect(inlineFetchMock.mock.calls[0]?.[0]).toBe(`http://cms:8055/assets/${assetId}`);
    expect(inline.headers.get("content-disposition")).toBeNull();
    expect(inline.headers.get("content-type")).toBe("application/pdf");
  });

  it("forwards the negotiation headers and the website token, not the credentials of the visitor", async () => {
    const fetchMock = stubFetch(() => new Response("", { status: 200 }));

    await proxyDirectusAsset(
      toRequest("", {
        accept: "image/avif,image/webp",
        "if-none-match": 'W/"abc"',
        authorization: "Bearer token",
        cookie: "session=1",
      }),
      assetId,
    );

    const headers = sentHeaders(fetchMock);

    expect(headers.get("accept")).toBe("image/avif,image/webp");
    expect(headers.get("if-none-match")).toBe('W/"abc"');
    expect(headers.get("authorization")).toBe("Bearer website-token");
    expect(headers.get("cookie")).toBeNull();
  });

  it("answers 400 for an id that is not an asset id and does not call Directus", async () => {
    const fetchMock = stubFetch(() => new Response("", { status: 200 }));

    const response = await proxyDirectusAsset(toRequest(), "../users");

    expect(response.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns the status of Directus for a missing asset and for an unchanged one", async () => {
    stubFetch(() => new Response('{"errors":[]}', { status: 404, headers: { "content-type": "application/json" } }));

    expect((await proxyDirectusAsset(toRequest(), assetId)).status).toBe(404);

    stubFetch(() => new Response(null, { status: 304 }));

    expect((await proxyDirectusAsset(toRequest(), assetId)).status).toBe(304);
  });

  it("answers 502 when Directus is unreachable", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn<typeof fetch>(() => Promise.reject(new Error("fetch failed"))),
    );

    const response = await proxyDirectusAsset(toRequest(), assetId);

    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ errors: [{ message: "The CMS did not answer" }] });
  });
});
