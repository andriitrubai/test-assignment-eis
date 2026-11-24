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
});
