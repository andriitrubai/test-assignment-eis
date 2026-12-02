import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { printGraphqlDocument } from "@/infra/graphql/index.server";

import { maxGraphqlBodyBytes, proxyDirectusGraphql } from "./directus-proxy.handler.server";
import * as generated from "./generated/graphql";
import { SiteFilesDocument } from "./generated/graphql";

const allowedBody = JSON.stringify({
  query: printGraphqlDocument(SiteFilesDocument),
  operationName: "SiteFiles",
  variables: {},
});

const toRequest = (body?: string): Request => {
  return new Request("http://localhost:3000/api/graphql", { method: "POST", body });
};

beforeEach(() => {
  vi.stubEnv("DIRECTUS_URL", "http://cms:8055");
  vi.stubEnv("WEBSITE_TOKEN", "website-token");
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("proxyDirectusGraphql", () => {
  it("forwards the body to the Directus GraphQL endpoint and returns its answer", async () => {
    const fetchMock = vi.fn<typeof fetch>(() => Promise.resolve(new Response('{"data":{}}', { status: 200 })));
    vi.stubGlobal("fetch", fetchMock);

    const response = await proxyDirectusGraphql(toRequest(allowedBody));

    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock.mock.calls[0]?.[0]).toBe("http://cms:8055/graphql");
    expect(fetchMock.mock.calls[0]?.[1]).toMatchObject({ method: "POST", body: allowedBody });
    expect(response.status).toBe(200);
    expect(await response.text()).toBe('{"data":{}}');
  });

  it("sends the website token instead of the visitor's headers", async () => {
    const fetchMock = vi.fn<typeof fetch>(() => Promise.resolve(new Response("{}", { status: 200 })));
    vi.stubGlobal("fetch", fetchMock);

    const request = new Request("http://localhost:3000/api/graphql", {
      method: "POST",
      body: allowedBody,
      headers: { authorization: "Bearer token", cookie: "session=1" },
    });

    await proxyDirectusGraphql(request);

    expect(fetchMock.mock.calls[0]?.[1]?.headers).toEqual({
      "content-type": "application/json",
      authorization: "Bearer website-token",
    });
  });

  it("keeps the status of a Directus error", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn<typeof fetch>(() => Promise.resolve(new Response('{"errors":[]}', { status: 400 }))),
    );

    expect((await proxyDirectusGraphql(toRequest(allowedBody))).status).toBe(400);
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

    const response = await proxyDirectusGraphql(toRequest(allowedBody));

    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ errors: [{ message: "The CMS did not answer" }] });
  });

  it("answers 403 for an operation that is not generated, including introspection", async () => {
    const fetchMock = vi.fn<typeof fetch>();
    vi.stubGlobal("fetch", fetchMock);

    for (const query of ["{ pages { id } }", "{ __schema { types { name } } }", "mutation { a }"]) {
      expect((await proxyDirectusGraphql(toRequest(JSON.stringify({ query })))).status).toBe(403);
    }

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("answers 400 for a body that is not a JSON object with a query", async () => {
    const fetchMock = vi.fn<typeof fetch>();
    vi.stubGlobal("fetch", fetchMock);

    for (const body of ["not json", "[]", "{}", '{"query":1}']) {
      expect((await proxyDirectusGraphql(toRequest(body))).status).toBe(400);
    }

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("answers 413 for a body over the limit without calling Directus", async () => {
    const fetchMock = vi.fn<typeof fetch>();
    vi.stubGlobal("fetch", fetchMock);

    const body = JSON.stringify({
      query: printGraphqlDocument(SiteFilesDocument),
      pad: "x".repeat(maxGraphqlBodyBytes),
    });

    expect((await proxyDirectusGraphql(toRequest(body))).status).toBe(413);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("forwards only the query, the operation name and the variables", async () => {
    const fetchMock = vi.fn<typeof fetch>(() => Promise.resolve(new Response("{}", { status: 200 })));
    vi.stubGlobal("fetch", fetchMock);

    await proxyDirectusGraphql(
      toRequest(JSON.stringify({ query: printGraphqlDocument(SiteFilesDocument), extensions: { a: 1 } })),
    );

    const forwarded = JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body)) as Record<string, unknown>;

    expect(Object.keys(forwarded).sort()).toEqual(["query"]);
  });

  it("forwards every generated operation", async () => {
    const operations = Object.values(generated).filter((value) => {
      return typeof value === "object" && JSON.stringify(value).includes('"OperationDefinition"');
    });
    const fetchMock = vi.fn<typeof fetch>(() => Promise.resolve(new Response("{}", { status: 200 })));
    vi.stubGlobal("fetch", fetchMock);

    for (const operation of operations) {
      const query = printGraphqlDocument(operation as Parameters<typeof printGraphqlDocument>[0]);

      expect((await proxyDirectusGraphql(toRequest(JSON.stringify({ query })))).status).toBe(200);
    }

    expect(operations.length).toBeGreaterThan(0);
    expect(fetchMock).toHaveBeenCalledTimes(operations.length);
  });
});
