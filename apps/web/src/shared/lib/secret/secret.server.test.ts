import { describe, expect, it } from "vitest";

import { isSecretEqual } from "./secret.server";

describe("isSecretEqual", () => {
  it("accepts the same value", () => {
    expect(isSecretEqual("s3cret", "s3cret")).toBe(true);
  });

  it("rejects a different value of the same or another length", () => {
    expect(isSecretEqual("s3creT", "s3cret")).toBe(false);
    expect(isSecretEqual("s3cret-longer", "s3cret")).toBe(false);
  });

  it("rejects a missing or empty value", () => {
    expect(isSecretEqual(null, "s3cret")).toBe(false);
    expect(isSecretEqual(undefined, "s3cret")).toBe(false);
    expect(isSecretEqual("", "s3cret")).toBe(false);
  });
});
