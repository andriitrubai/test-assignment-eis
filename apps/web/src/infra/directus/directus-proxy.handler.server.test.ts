import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { proxyDirectusGraphql } from "./directus-proxy.handler.server";

const toRequest = (body?: string): Request => {
  return new Request("http://localhost:3000/api/graphql", { method: "POST", body });
};

beforeEach(() => {
  vi.stubEnv("DIRECTUS_URL", "http://cms:8055");
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("proxyDirectusGraphql", () => {
  it("forwards the body to the Directus GraphQL endpoint and returns its answer", async () => {
    const fetchMock = vi.fn<typeof fetch>(() => Promise.resolve(new Response('{"data":{}}', { status: 200 })));
    vi.stubGlobal("fetch", fetchMock);

    const response = await proxyDirectusGraphql(toRequest('{"query":"{ pages { id } }"}'));

    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock.mock.calls[0]?.[0]).toBe("http://cms:8055/graphql");
    expect(fetchMock.mock.calls[0]?.[1]).toMatchObject({ method: "POST", body: '{"query":"{ pages { id } }"}' });
    expect(response.status).toBe(200);
    expect(await response.text()).toBe('{"data":{}}');
  });

  it("does not forward request headers", async () => {
    const fetchMock = vi.fn<typeof fetch>(() => Promise.resolve(new Response("{}", { status: 200 })));
    vi.stubGlobal("fetch", fetchMock);

    const request = new Request("http://localhost:3000/api/graphql", {
      method: "POST",
      body: "{}",
      headers: { authorization: "Bearer token", cookie: "session=1" },
    });

    await proxyDirectusGraphql(request);

    expect(fetchMock.mock.calls[0]?.[1]?.headers).toEqual({ "content-type": "application/json" });
  });

  it("keeps the status of a Directus error", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn<typeof fetch>(() => Promise.resolve(new Response('{"errors":[]}', { status: 400 }))),
    );

    expect((await proxyDirectusGraphql(toRequest("{}"))).status).toBe(400);
  });

  it("answers 400 for an empty body without calling Directus", async () => {
    const fetchMock = vi.fn<typeof fetch>();
    vi.stubGlobal("fetch", fetchMock);

    const response = await proxyDirectusGraphql(toRequest());

    expect(response.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("answers 502 when Directus is unreachable", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn<typeof fetch>(() => Promise.reject(new TypeError("fetch failed"))),
    );

    const response = await proxyDirectusGraphql(toRequest("{}"));

    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ errors: [{ message: "The CMS did not answer" }] });
  });
});
