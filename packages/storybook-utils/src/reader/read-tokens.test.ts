import { describe, expect, it } from "vitest";
import { readTokens } from "./read-tokens";

describe("readTokens", () => {
  it("flattens nested groups into rows", () => {
    const rows = readTokens("colors", {
      white: { value: "#fff", description: "white" },
      brand: { bays: { main: { value: "#0030de" } } },
    });

    expect(rows).toEqual([
      {
        token: "colors.white",
        path: "white",
        segments: ["white"],
        cssVar: "--colors-white",
        value: "#fff",
        conditions: {},
        description: "white",
      },
      {
        token: "colors.brand.bays.main",
        path: "brand.bays.main",
        segments: ["brand", "bays", "main"],
        cssVar: "--colors-brand-bays-main",
        value: "#0030de",
        conditions: {},
      },
    ]);
  });

  it("splits conditional values into base and conditions", () => {
    const [row] = readTokens("colors", {
      ui: { main: { value: { base: "{colors.theme.dark-main}", _bold: "{colors.white}", _dark: "{colors.white}" } } },
    });

    expect(row?.value).toBe("{colors.theme.dark-main}");
    expect(row?.conditions).toEqual({ _bold: "{colors.white}", _dark: "{colors.white}" });
  });

  it("drops DEFAULT from the path and keeps its siblings", () => {
    const rows = readTokens("shadows", {
      focus: { DEFAULT: { value: "0 0 0 2px red" }, forms: { value: "0 0 6px red" } },
    });

    expect(rows.map((row) => [row.token, row.cssVar])).toEqual([
      ["shadows.focus", "--shadows-focus"],
      ["shadows.focus.forms", "--shadows-focus-forms"],
    ]);
  });

  it("keeps composite values that are not conditional", () => {
    const gradient = { type: "linear", placement: "to bottom", stops: [] };
    const [row] = readTokens("gradients", { vertical: { value: gradient } });

    expect(row?.value).toBe(gradient);
    expect(row?.conditions).toEqual({});
  });
});
