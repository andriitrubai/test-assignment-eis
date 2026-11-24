import { defineSemanticTokens } from "@pandacss/dev";
import { bay } from "../../themes";
import { colors } from "./colors";

export const semanticTokens = defineSemanticTokens({
  colors: {
    ...colors,
    ...bay.semanticTokens.colors,
  },
});
