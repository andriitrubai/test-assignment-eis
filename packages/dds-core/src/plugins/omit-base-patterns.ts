import { definePlugin } from "@pandacss/dev";

type PluginHooks = NonNullable<Parameters<typeof definePlugin>[0]["hooks"]>;

const omitPatterns: NonNullable<PluginHooks["config:resolved"]> = ({ config, utils }) =>
  utils.omit(config, ["patterns"]);

export const omitBasePatterns = definePlugin({
  name: "omit-base-patterns",
  hooks: {
    "config:resolved": omitPatterns,
  },
});
