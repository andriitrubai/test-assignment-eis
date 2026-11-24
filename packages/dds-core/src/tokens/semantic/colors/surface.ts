import { defineSemanticTokens } from "@pandacss/dev";

export const surface = defineSemanticTokens.colors({
  fg: {
    main: { value: { base: "{colors.grey.900}", _bold: "{colors.white}", _dark: "{colors.white}" } },
    muted: {
      value: {
        base: "{colors.grey.700}",
        _bold: "{colors.white-alpha.800}",
        _dark: "{colors.white-alpha.800}",
      },
    },
    highlight: {
      value: {
        base: "{colors.theme.highlight}",
        _bold: "{colors.theme.accent}",
        _dark: "{colors.theme.accent}",
      },
    },
    onAccent: { value: "{colors.white}" },
  },
  bg: {
    main: {
      value: {
        base: "{colors.grey.100}",
        _bold: "{colors.theme.dark-darkest}",
        _dark: "{colors.grey.900}",
      },
    },
    surface: {
      value: { base: "{colors.white}", _bold: "{colors.theme.dark-main}", _dark: "{colors.grey.850}" },
    },
    "surface-highlight": {
      description: "card hover",
      value: {
        base: "{colors.theme.light-main}",
        _bold: "{colors.theme.highlight}",
        _dark: "{colors.grey.800}",
      },
    },
    subtle: { value: "{colors.neutral.50}" },
  },
  border: {
    main: {
      value: {
        base: "{colors.grey-alpha.300}",
        _bold: "{colors.white-alpha.300}",
        _dark: "{colors.white-alpha.200}",
      },
    },
    strong: {
      description: "inputs, form elements",
      value: { base: "{colors.grey.450}", _bold: "{colors.white}", _dark: "{colors.grey.400}" },
    },
  },
});
