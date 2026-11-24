import { defineSemanticTokens } from "@pandacss/dev";

export const illustrations = defineSemanticTokens.colors({
  illustrations: {
    main: {
      value: {
        base: "{colors.theme.illustrations.main}",
        _bold: "{colors.white}",
        _dark: "{colors.theme.illustrations.light}",
      },
    },
    dark: {
      value: {
        base: "{colors.theme.illustrations.dark}",
        _bold: "{colors.theme.illustrations.highlight}",
        _dark: "{colors.theme.illustrations.dark}",
      },
    },
    light: {
      value: {
        base: "{colors.theme.illustrations.light}",
        _bold: "{colors.theme.illustrations.dark}",
        _dark: "{colors.theme.illustrations.light}",
      },
    },
    highlight: {
      value: {
        base: "{colors.theme.illustrations.highlight}",
        _bold: "{colors.theme.illustrations.accent}",
        _dark: "{colors.theme.illustrations.highlight}",
      },
    },
    "dark-on-highlight": {
      value: {
        base: "{colors.theme.illustrations.main}",
        _bold: "{colors.theme.illustrations.highlight}",
        _dark: "{colors.theme.illustrations.main}",
      },
    },
    accent: {
      value: {
        base: "{colors.theme.illustrations.accent}",
        _bold: "{colors.brand.bays.accent}",
        _dark: "{colors.theme.illustrations.accent}",
      },
    },
  },
  "graph-experimental": {
    primary: {
      value: { base: "{colors.theme.dark-main}", _bold: "{colors.white}", _dark: "{colors.white}" },
    },
    highlight: {
      value: {
        base: "{colors.theme.highlight}",
        _bold: "{colors.theme.accent}",
        _dark: "{colors.theme.accent}",
      },
    },
  },
  "map-experimental": {
    primary: {
      value: { base: "{colors.theme.dark-main}", _bold: "{colors.white}", _dark: "{colors.white}" },
    },
    secondary: {
      value: {
        base: "{colors.theme.dark-darkest}",
        _bold: "{colors.theme.light-contrast}",
        _dark: "{colors.white-alpha.700}",
      },
    },
    tertiary: {
      value: {
        base: "{colors.theme.highlight}",
        _bold: "{colors.theme.light-main}",
        _dark: "{colors.theme.light-main}",
      },
    },
    accent: {
      value: {
        base: "{colors.theme.accent}",
        _bold: "{colors.theme.accent}",
        _dark: "{colors.theme.accent}",
      },
    },
    light: {
      value: {
        base: "{colors.theme.light-main}",
        _bold: "{colors.theme.highlight}",
        _dark: "{colors.grey.600}",
      },
    },
    "light-2": {
      value: {
        base: "{colors.theme.light-lightest}",
        _bold: "{colors.theme.dark-darkest}",
        _dark: "{colors.grey.600}",
      },
    },
    additional: {
      value: {
        base: "{colors.theme.light-contrast}",
        _bold: "{colors.theme.dark-darkest}",
        _dark: "{colors.grey.600}",
      },
    },
  },
});
