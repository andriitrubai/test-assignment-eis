import { defineConditions } from "@pandacss/dev";

export const conditions = defineConditions({
  extend: {
    dark: '.dark &, [data-color-mode="dark"] &',
    bold: '[data-color-mode="bold"] &',
  },
});
