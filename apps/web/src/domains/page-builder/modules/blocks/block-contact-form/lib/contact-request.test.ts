import { afterEach, describe, expect, it, vi } from "vitest";

import { parseContactRequest, sendContactRequest } from "./contact-request";

const valid = {
  name: " Mari Maasikas ",
  email: "mari@example.com",
  phone: "+372 5555 5555",
  company_name: "Maasikas OÜ",
  message: "Soovin infot digitaliseerimise toetuse kohta.",
  consent: true as const,
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("parseContactRequest", () => {
  it("gives the trimmed request for valid values", () => {
    expect(parseContactRequest(valid)).toEqual({
      request: { ...valid, name: "Mari Maasikas" },
      errors: null,
    });
  });

  it("marks every empty field as required", () => {
    expect(
      parseContactRequest({ name: " ", email: "", phone: "", company_name: "", message: "", consent: false }),
    ).toEqual({
      request: null,
      errors: {
        name: "required",
        email: "required",
        phone: "required",
        company_name: "required",
        message: "required",
        consent: "consent",
      },
    });
  });

  it("marks a value over the limit as too long and a wrong address as an e-mail error", () => {
    expect(parseContactRequest({ ...valid, name: "x".repeat(256), email: "mari", message: "x".repeat(5001) })).toEqual({
      request: null,
      errors: { name: "tooLong", email: "email", message: "tooLong" },
    });
  });

  it.each(["123", "+372 55", "5555 5555 abc", "++372 5555 5555", "1234567890123456", "+372 5555 5555 ext"])(
    "marks the phone %j as a phone error",
    (phone) => {
      expect(parseContactRequest({ ...valid, phone }).errors).toEqual({ phone: "phone" });
    },
  );

  it.each(["+372 5555 5555", "55555555", "(+372) 555-5555", "+44 20 7946 0958", "1234567"])(
    "accepts the phone %j",
    (phone) => {
      expect(parseContactRequest({ ...valid, phone }).errors).toBeNull();
    },
  );

  it("accepts the longest allowed values", () => {
    expect(
      parseContactRequest({ ...valid, company_name: "x".repeat(255), message: "x".repeat(5000) }).errors,
    ).toBeNull();
  });
});

describe("sendContactRequest", () => {
  const request = { ...valid, name: "Mari Maasikas" };
  const trap = { website: "", elapsed_ms: 5_000 };

  it("posts the request with the trap fields as JSON to the contact route and reports success", async () => {
    const fetchMock = vi.fn<typeof fetch>(() => Promise.resolve(new Response(null, { status: 204 })));
    vi.stubGlobal("fetch", fetchMock);

    await expect(sendContactRequest(request, trap)).resolves.toBe(true);
    expect(fetchMock).toHaveBeenCalledExactlyOnceWith("/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...request, ...trap }),
    });
  });

  it("reports a failure for an error status and for a network error", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn<typeof fetch>(() => Promise.resolve(new Response("{}", { status: 502 }))),
    );
    await expect(sendContactRequest(request, trap)).resolves.toBe(false);

    vi.stubGlobal(
      "fetch",
      vi.fn<typeof fetch>(() => Promise.reject(new TypeError("offline"))),
    );
    await expect(sendContactRequest(request, trap)).resolves.toBe(false);
  });
});
