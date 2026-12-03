import { describe, expect, it } from "vitest";

import { toTitleTemplate } from "./site-title";

describe("toTitleTemplate", () => {
  it("appends the suffix after the page title", () => {
    expect(toTitleTemplate("| EIS")).toBe("%s | EIS");
  });

  it("keeps the page title alone without a suffix", () => {
    expect(toTitleTemplate(null)).toBe("%s");
  });
});
