import { describe, expect, it } from "vitest";

import { scaffoldMocks } from "./scaffold.mock";
import { scaffoldSchema } from "./scaffold.schema";

describe("scaffoldSchema", () => {
  it.each(Object.entries(scaffoldMocks))("accepts the mock %s unchanged", (_name, mock) => {
    expect(scaffoldSchema.parse(mock)).toEqual(mock);
  });

  it.each([{ navbar: scaffoldMocks.full.navbar }, { footer: scaffoldMocks.full.footer }, null])(
    "rejects %j",
    (value) => {
      expect(scaffoldSchema.safeParse(value).success).toBe(false);
    },
  );
});
