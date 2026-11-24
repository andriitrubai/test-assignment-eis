import { defineSemanticTokens } from "@pandacss/dev";

export const other = defineSemanticTokens.colors({
  accessibility: {
    "focus-ring": {
      value: {
        base: "{colors.theme.dark-focus}",
        _bold: "{colors.theme.light-focus}",
        _dark: "{colors.white-alpha.950}",
      },
    },
    "focus-ring-alpha": {
      value: {
        base: "{colors.theme.highlight-40}",
        _bold: "{colors.theme.light-focus-alpha}",
        _dark: "{colors.white-alpha.400}",
      },
    },
  },
  ds: {
    transparent: {
      value: {
        base: "rgba(255, 255, 255, 0)",
        _bold: "rgba(255, 255, 255, 0)",
        _dark: "rgba(255, 255, 255, 0)",
      },
    },
    figma: {
      value: {
        base: "rgba(151, 71, 255, 1)",
        _bold: "rgba(201, 160, 254, 1)",
        _dark: "rgba(201, 160, 254, 1)",
      },
    },
    "figma-transparent": {
      value: {
        base: "rgba(151, 71, 255, 0.5)",
        _bold: "rgba(201, 160, 254, 0.5)",
        _dark: "rgba(201, 160, 254, 0.5)",
      },
    },
    "overflow-gradient-gb-main": {
      value: {
        base: "{colors.transparent.grey-100}",
        _bold: "{colors.theme.dark-darkest-alpha-0}",
        _dark: "{colors.transparent.grey-900}",
      },
    },
    "overflow-gradient-gb-surface": {
      value: {
        base: "{colors.white-alpha.0}",
        _bold: "{colors.theme.dark-main-alpha-0}",
        _dark: "{colors.transparent.grey-850}",
      },
    },
  },
  other: {
    "page-overlay-solid": {
      value: { base: "{colors.grey.800}", _bold: "{colors.grey.800}", _dark: "{colors.grey.800}" },
    },
    "page-overlay": {
      value: {
        base: "rgba(14, 23, 42, 0.8)",
        _bold: "rgba(14, 23, 42, 0.8)",
        _dark: "rgba(14, 23, 42, 0.8)",
      },
    },
    "page-overlay-subtle": {
      value: {
        base: "{colors.grey-alpha.200}",
        _bold: "rgba(14, 23, 42, 0.3)",
        _dark: "rgba(14, 23, 42, 0.3)",
      },
    },
    "media-overlay": {
      value: {
        base: "rgba(14, 23, 42, 0.5)",
        _bold: "rgba(51, 65, 85, 0.7)",
        _dark: "rgba(51, 65, 85, 0.7)",
      },
    },
    "on-overlay": { value: { base: "{colors.white}", _bold: "{colors.white}", _dark: "{colors.white}" } },
    skeleton: {
      value: {
        base: "{colors.grey-alpha.100}",
        _bold: "{colors.white-alpha.200}",
        _dark: "{colors.white-alpha.200}",
      },
    },
  },
});
