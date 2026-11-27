import { describe, expect, it } from "vitest";

import { appSettingsMocks } from "./app-settings.mock";
import { appSettingsSchema } from "./app-settings.schema";

describe("appSettingsSchema", () => {
  it.each(Object.entries(appSettingsMocks))("accepts the mock %s unchanged", (_name, mock) => {
    expect(appSettingsSchema.parse(mock)).toEqual(mock);
  });

  it.each([{ navbar: appSettingsMocks.full.navbar }, { footer: appSettingsMocks.full.footer }, null])(
    "rejects %j",
    (value) => {
      expect(appSettingsSchema.safeParse(value).success).toBe(false);
    },
  );
});
