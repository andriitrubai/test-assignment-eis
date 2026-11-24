import { describe, expect, it } from "vitest";

import { metadata } from "./layout";

describe("Layout", () => {
  it("sets the document title", () => {
    expect(metadata.title).toBe("EIS Platform");
  });
});
