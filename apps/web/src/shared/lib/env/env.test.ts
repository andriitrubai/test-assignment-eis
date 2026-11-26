import { describe, expect, it } from "vitest";

import { EnvValidationError, envReader } from "./env";

describe("envReader.required", () => {
  it("returns the trimmed value", () => {
    expect(envReader.required(" value ", "NAME")).toBe("value");
  });

  it("throws with the variable name for an unset, empty or blank value", () => {
    expect(() => envReader.required("", "NAME")).toThrow(EnvValidationError);
    expect(() => envReader.required("  ", "NAME")).toThrow(EnvValidationError);
    expect(() => envReader.required(undefined, "NAME")).toThrow("NAME is required but not set");
  });
});

describe("envReader.optional", () => {
  it("returns undefined for an unset or empty value", () => {
    expect(envReader.optional(undefined)).toBeUndefined();
    expect(envReader.optional("")).toBeUndefined();
  });

  it("returns the value or the fallback", () => {
    expect(envReader.optional("value", "fallback")).toBe("value");
    expect(envReader.optional("", "fallback")).toBe("fallback");
  });
});

describe("envReader.url", () => {
  it("parses an absolute URL", () => {
    expect(envReader.url("http://cms:8055", "NAME").href).toBe("http://cms:8055/");
  });

  it("throws for a value that is not an absolute URL", () => {
    expect(() => envReader.url("not a url", "NAME")).toThrow('NAME must be an absolute URL, got "not a url"');
    expect(() => envReader.url("/relative", "NAME")).toThrow(EnvValidationError);
  });

  it("throws when nothing is set", () => {
    expect(() => envReader.url(undefined, "NAME")).toThrow("NAME is required but not set");
  });
});
