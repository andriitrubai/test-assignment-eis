import { defineSemanticTokens } from "@pandacss/dev";
import { custom } from "./custom";
import { illustrations } from "./illustrations";
import { other } from "./other";
import { status } from "./status";
import { surface } from "./surface";
import { ui } from "./ui";

export const colors = defineSemanticTokens.colors({
  ...surface,
  ...ui,
  ...status,
  ...custom,
  ...other,
  ...illustrations,
  accent: {
    DEFAULT: { value: "{colors.blue.600}" },
    hover: { value: "{colors.blue.700}" },
  },
  focusRing: { value: "{colors.blue.500}" },
});
