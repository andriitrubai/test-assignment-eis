import { isValidElement } from "react";
import { describe, expect, it } from "vitest";
import RootLayout, { metadata } from "./layout.tsx";

describe("RootLayout", () => {
  it("sets the document title", () => {
    expect(metadata.title).toBe("EIS Platform");
  });

  it("sets the document language to Estonian", () => {
    const element = RootLayout({ children: null });

    expect(isValidElement(element)).toBe(true);
    expect(element.props.lang).toBe("et");
  });
});
