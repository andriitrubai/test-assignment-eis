import { describe, expect, it } from "vitest";

import { toHeadingTag } from "./heading-level";

describe("toHeadingTag", () => {
  it("keeps the base level for sections that follow the first block", () => {
    expect(toHeadingTag(2, 2)).toBe("h2");
    expect(toHeadingTag(3, 2)).toBe("h3");
    expect(toHeadingTag(4, 2)).toBe("h4");
  });

  it("moves every level up by one for the first block", () => {
    expect(toHeadingTag(2, 1)).toBe("h1");
    expect(toHeadingTag(3, 1)).toBe("h2");
    expect(toHeadingTag(4, 1)).toBe("h3");
  });
});
