import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { forwardContactRequest } from "./contact-request.handler.server";

const valid = {
  name: " Mari Maasikas ",
  email: "mari@example.com",
  phone: "+372 5555 5555",
  company_name: "Maasikas OÜ",
  message: "Soovin infot.",
};

const toRequest = (body: string, headers?: HeadersInit): Request => {
  return new Request("http://localhost:3000/api/contact", { method: "POST", body, headers });
};

beforeEach(() => {
  vi.stubEnv("DIRECTUS_URL", "http://cms:8055");
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("forwardContactRequest", () => {
  it("forwards the trimmed request to the backend and returns its answer", async () => {
    const fetchMock = vi.fn<typeof fetch>(() => Promise.resolve(new Response('{"ok":true}', { status: 201 })));
    vi.stubGlobal("fetch", fetchMock);

    const response = await forwardContactRequest(toRequest(JSON.stringify(valid)));

    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock.mock.calls[0]?.[0]).toBe("http://cms:8055/contact");
    expect(fetchMock.mock.calls[0]?.[1]).toMatchObject({
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...valid, name: "Mari Maasikas" }),
    });
    expect(response.status).toBe(201);
    expect(await response.text()).toBe('{"ok":true}');
  });

  it("does not forward request headers", async () => {
    const fetchMock = vi.fn<typeof fetch>(() => Promise.resolve(new Response("{}", { status: 200 })));
    vi.stubGlobal("fetch", fetchMock);

    await forwardContactRequest(toRequest(JSON.stringify(valid), { cookie: "session=1", authorization: "Bearer x" }));

    expect(fetchMock.mock.calls[0]?.[1]?.headers).toEqual({ "content-type": "application/json" });
  });

  it.each([
    ["no JSON", "name=Mari"],
    ["a missing field", JSON.stringify({ ...valid, message: undefined })],
    ["an unknown field", JSON.stringify({ ...valid, extra: "x" })],
    ["a wrong e-mail", JSON.stringify({ ...valid, email: "mari" })],
  ])("answers 400 without calling the backend for %s", async (_, body) => {
    const fetchMock = vi.fn<typeof fetch>();
    vi.stubGlobal("fetch", fetchMock);

    const response = await forwardContactRequest(toRequest(body));

    expect(response.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("answers 502 when the backend does not answer", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn<typeof fetch>(() => Promise.reject(new TypeError("offline"))),
    );

    const response = await forwardContactRequest(toRequest(JSON.stringify(valid)));

    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ errors: [{ message: "The contact service did not answer" }] });
  });
});
