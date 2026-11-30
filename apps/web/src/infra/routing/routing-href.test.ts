import { describe, expect, it } from "vitest";

import { toLocalizedHref } from "./routing-href";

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
