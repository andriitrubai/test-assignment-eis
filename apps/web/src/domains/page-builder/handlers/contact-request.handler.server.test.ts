import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  contactRequestBodyLimit,
  contactRequestRateLimit,
  createContactRequestHandler,
} from "./contact-request.handler.server";
import { createRateLimiter } from "./rate-limiter.server";

const valid = {
  name: " Mari Maasikas ",
  email: "mari@example.com",
  phone: "+372 5555 5555",
  company_name: "Maasikas OÜ",
  message: "Soovin infot.",
  consent: true,
  consent_text: "Nõustun oma andmete töötlemisega päringule vastamiseks.",
};

const trap = { website: "", elapsed_ms: 5_000 };

const submitted = { ...valid, ...trap };

let forwardContactRequest: (request: Request) => Promise<Response>;

const toRequest = (body: string, headers?: HeadersInit): Request => {
  return new Request("http://localhost:3000/api/contact", { method: "POST", body, headers });
};

beforeEach(() => {
  vi.stubEnv("DIRECTUS_URL", "http://cms:8055");
  vi.stubEnv("WEBSITE_TOKEN", "website-token");
  forwardContactRequest = createContactRequestHandler(createRateLimiter(contactRequestRateLimit));
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("forwardContactRequest", () => {
  it("forwards the trimmed request without trap fields and answers 201 with an empty object", async () => {
    const fetchMock = vi.fn<typeof fetch>(() => Promise.resolve(new Response('{"id":7}', { status: 201 })));
    vi.stubGlobal("fetch", fetchMock);

    const response = await forwardContactRequest(toRequest(JSON.stringify(submitted)));

    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock.mock.calls[0]?.[0]).toBe("http://cms:8055/contact");
    expect(fetchMock.mock.calls[0]?.[1]).toMatchObject({
      method: "POST",
      headers: { "content-type": "application/json", authorization: "Bearer website-token" },
      body: JSON.stringify({ ...valid, name: "Mari Maasikas" }),
    });
    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({});
  });

  it("forwards only the client address and the website token, not other request headers", async () => {
    const fetchMock = vi.fn<typeof fetch>(() => Promise.resolve(new Response("{}", { status: 200 })));
    vi.stubGlobal("fetch", fetchMock);

    await forwardContactRequest(
      toRequest(JSON.stringify(submitted), {
        cookie: "session=1",
        authorization: "Bearer x",
        "x-forwarded-for": "203.0.113.9, 198.51.100.7",
        "user-agent": "Browser/1.0",
      }),
    );

    expect(fetchMock.mock.calls[0]?.[1]?.headers).toEqual({
      "content-type": "application/json",
      authorization: "Bearer website-token",
      "x-forwarded-for": "198.51.100.7",
    });
  });

  it("does not send an address when the client is unknown", async () => {
    const fetchMock = vi.fn<typeof fetch>(() => Promise.resolve(new Response("{}", { status: 200 })));
    vi.stubGlobal("fetch", fetchMock);

    await forwardContactRequest(toRequest(JSON.stringify(submitted)));

    expect(fetchMock.mock.calls[0]?.[1]?.headers).toEqual({
      "content-type": "application/json",
      authorization: "Bearer website-token",
    });
  });

  it.each([
    ["no JSON", "name=Mari"],
    ["a missing field", JSON.stringify({ ...submitted, message: undefined })],
    ["an unknown field", JSON.stringify({ ...submitted, extra: "x" })],
    ["a wrong e-mail", JSON.stringify({ ...submitted, email: "mari" })],
    ["no consent", JSON.stringify({ ...submitted, consent: false })],
    ["a missing consent", JSON.stringify({ ...submitted, consent: undefined })],
    ["a missing consent sentence", JSON.stringify({ ...submitted, consent_text: undefined })],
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

    const response = await forwardContactRequest(toRequest(JSON.stringify(submitted)));

    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ errors: [{ message: "The contact service did not answer" }] });
  });

  it("passes a backend error through", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn<typeof fetch>(() => Promise.resolve(new Response('{"errors":[]}', { status: 400 }))),
    );

    const response = await forwardContactRequest(toRequest(JSON.stringify(submitted)));

    expect(response.status).toBe(400);
    expect(await response.text()).toBe('{"errors":[]}');
  });

  it.each([
    ["a filled honeypot", { ...valid, website: "https://spam.example", elapsed_ms: 5_000 }],
    ["a missing time-to-submit", { ...valid, website: "" }],
    ["a submit under 3 seconds", { ...valid, website: "", elapsed_ms: 2_999 }],
    ["invalid fields from a bot", { website: "x" }],
  ])("answers 201 like a real success without calling the backend for %s", async (_, body) => {
    const fetchMock = vi.fn<typeof fetch>();
    vi.stubGlobal("fetch", fetchMock);

    const response = await forwardContactRequest(toRequest(JSON.stringify(body)));

    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({});
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("answers 413 by content-length before reading the body", async () => {
    const fetchMock = vi.fn<typeof fetch>();
    vi.stubGlobal("fetch", fetchMock);

    const response = await forwardContactRequest(
      toRequest("{}", { "content-length": String(contactRequestBodyLimit + 1) }),
    );

    expect(response.status).toBe(413);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("answers 413 for a streamed body over the limit", async () => {
    const fetchMock = vi.fn<typeof fetch>();
    vi.stubGlobal("fetch", fetchMock);

    const chunk = new TextEncoder().encode("a".repeat(8_192));
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        for (let index = 0; index < 3; index += 1) controller.enqueue(chunk);
        controller.close();
      },
    });
    const request = new Request("http://localhost:3000/api/contact", {
      method: "POST",
      body,
      duplex: "half",
    } as RequestInit);

    const response = await forwardContactRequest(request);

    expect(response.status).toBe(413);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("accepts a valid 5000-character non-Latin message under the limit", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn<typeof fetch>(() => Promise.resolve(new Response('{"id":1}', { status: 201 }))),
    );

    const response = await forwardContactRequest(
      toRequest(JSON.stringify({ ...submitted, message: "ж".repeat(5_000) })),
    );

    expect(response.status).toBe(201);
  });

  it("answers 429 with Retry-After on the 6th request from one client", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn<typeof fetch>(() => Promise.resolve(new Response('{"id":1}', { status: 201 }))),
    );

    const send = (ip: string) =>
      forwardContactRequest(toRequest(JSON.stringify(submitted), { "x-forwarded-for": `203.0.113.9, ${ip}` }));

    for (let index = 0; index < 5; index += 1) {
      expect((await send("198.51.100.1")).status).toBe(201);
    }

    const limited = await send("198.51.100.1");

    expect(limited.status).toBe(429);
    expect(Number(limited.headers.get("retry-after"))).toBeGreaterThan(0);
    expect((await send("198.51.100.2")).status).toBe(201);
  });

  it("forwards a trimmed Turnstile token and passes a captcha error through", async () => {
    const captcha =
      '{"errors":[{"message":"The challenge was not accepted","extensions":{"code":"CAPTCHA_VALIDATION_ERROR"}}]}';
    const fetchMock = vi.fn<typeof fetch>(() => Promise.resolve(new Response(captcha, { status: 400 })));
    vi.stubGlobal("fetch", fetchMock);

    const response = await forwardContactRequest(
      toRequest(JSON.stringify({ ...submitted, turnstile_token: " token-1 " })),
    );

    expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).toEqual({
      ...valid,
      name: "Mari Maasikas",
      turnstile_token: "token-1",
    });
    expect(response.status).toBe(400);
    expect(await response.text()).toBe(captcha);
  });

  it("does not send an empty Turnstile token", async () => {
    const fetchMock = vi.fn<typeof fetch>(() => Promise.resolve(new Response("{}", { status: 201 })));
    vi.stubGlobal("fetch", fetchMock);

    await forwardContactRequest(toRequest(JSON.stringify({ ...submitted, turnstile_token: " " })));

    expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).not.toHaveProperty("turnstile_token");
  });
});
