import { describe, expect, it } from "vitest";
import { formatValue } from "./format-value";

describe("formatValue", () => {
  it("formats layered shadows", () => {
    expect(
      formatValue([
        { offsetX: "0px", offsetY: "1px", blur: "2px", spread: "0px", color: "red" },
        { inset: true, offsetX: "0px", offsetY: "16px", blur: "16px", spread: "-16px", color: "blue" },
      ]),
    ).toBe("0px 1px 2px 0px red, inset 0px 16px 16px -16px blue");
  });

  it("formats gradients", () => {
    expect(
      formatValue({
        type: "linear",
        placement: "to bottom",
        stops: [
          { color: "black", position: 0 },
          { color: "transparent", position: 100 },
        ],
      }),
    ).toBe("linear-gradient(to bottom, black 0%, transparent 100%)");
  });

  it("formats style objects as declarations", () => {
    expect(formatValue({ backdropFilter: "blur({blurs.sm})" })).toBe("backdropFilter: blur({blurs.sm})");
  });
});
