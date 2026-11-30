import { describe, expect, it } from "vitest";

import { isRouteHref, toLocalizedHref } from "./routing-href";

describe("toLocalizedHref", () => {
  it("splits a leading locale segment off an internal href", () => {
    expect(toLocalizedHref("/en")).toEqual({ locale: "en", href: "/" });
    expect(toLocalizedHref("/en/services")).toEqual({ locale: "en", href: "/services" });
    expect(toLocalizedHref("/et/teenused?q=1")).toEqual({ locale: "et", href: "/teenused?q=1" });
  });

  it("keeps hrefs without a locale segment as they are", () => {
    expect(toLocalizedHref("/teenused")).toEqual({ href: "/teenused" });
    expect(toLocalizedHref("/english")).toEqual({ href: "/english" });
    expect(toLocalizedHref("https://eis.ee/en")).toEqual({ href: "https://eis.ee/en" });
    expect(toLocalizedHref("//cdn.example.com/en")).toEqual({ href: "//cdn.example.com/en" });
    expect(toLocalizedHref("mailto:info@eis.ee")).toEqual({ href: "mailto:info@eis.ee" });
  });
});

describe("isRouteHref", () => {
  it("accepts internal page paths", () => {
    expect(isRouteHref("/")).toBe(true);
    expect(isRouteHref("/teenused?type=sme")).toBe(true);
    expect(isRouteHref("/en/services#contact")).toBe(true);
  });

  it("rejects paths the proxy does not localize and non-internal hrefs", () => {
    expect(isRouteHref("/api/assets/0470453d-bf2b-4530-8612-2ec2755049aa?download=true")).toBe(false);
    expect(isRouteHref("/_next/static/chunk.js")).toBe(false);
    expect(isRouteHref("/sitemap.xml")).toBe(false);
    expect(isRouteHref("/documents/report.pdf?v=1")).toBe(false);
    expect(isRouteHref("https://eis.ee/api")).toBe(false);
    expect(isRouteHref("//cdn.example.com/a")).toBe(false);
  });
});
