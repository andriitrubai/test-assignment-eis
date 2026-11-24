import { defineConditions } from "@pandacss/dev";
import { colorModes } from "./color-modes";
import { reactAria } from "./react-aria";

export const conditions = defineConditions({
  extend: {
    ...colorModes,
    ...reactAria,
  },
});
