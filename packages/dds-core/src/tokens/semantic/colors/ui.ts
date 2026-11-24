import { defineSemanticTokens } from "@pandacss/dev";

export const ui = defineSemanticTokens.colors({
  ui: {
    brand: {
      main: {
        value: { base: "{colors.theme.dark-main}", _bold: "{colors.white}", _dark: "{colors.white}" },
      },
      "main-active": {
        value: {
          base: "{colors.theme.dark-darkest}",
          _bold: "{colors.white-alpha.900}",
          _dark: "{colors.white-alpha.900}",
        },
      },
      "main-pressed": {
        value: {
          base: "{colors.theme.dark-darkest-active}",
          _bold: "{colors.white-alpha.950}",
          _dark: "{colors.white-alpha.950}",
        },
      },
      "on-brand": {
        value: { base: "{colors.white}", _bold: "{colors.theme.dark-main}", _dark: "{colors.grey.900}" },
      },
    },
    neutral: {
      main: { value: { base: "{colors.grey.900}", _bold: "{colors.white}", _dark: "{colors.white}" } },
      "main-active": {
        value: {
          base: "{colors.grey.950}",
          _bold: "{colors.white-alpha.800}",
          _dark: "{colors.white-alpha.800}",
        },
      },
      "main-pressed": {
        value: {
          base: "{colors.grey.800}",
          _bold: "{colors.white-alpha.950}",
          _dark: "{colors.white-alpha.950}",
        },
      },
      "on-neutral": {
        value: { base: "{colors.white}", _bold: "{colors.theme.dark-main}", _dark: "{colors.grey.900}" },
      },
    },
    "brand-subtle": {
      main: {
        value: {
          base: "{colors.theme.light-main}",
          _bold: "{colors.white-alpha.100}",
          _dark: "{colors.grey.700}",
        },
      },
      "main-active": {
        value: {
          base: "{colors.theme.light-main-active}",
          _bold: "{colors.white-alpha.200}",
          _dark: "{colors.grey.600}",
        },
      },
      "main-pressed": {
        value: {
          base: "{colors.theme.light-main-active-2}",
          _bold: "{colors.white-alpha.300}",
          _dark: "{colors.grey.500}",
        },
      },
      "on-brand-subtle": {
        value: { base: "{colors.theme.dark-main}", _bold: "{colors.white}", _dark: "{colors.white}" },
      },
    },
    "neutral-subtle-alpha": {
      main: {
        value: {
          base: "{colors.grey-alpha.100}",
          _bold: "{colors.white-alpha.200}",
          _dark: "{colors.grey.700}",
        },
      },
      "main-active": {
        value: {
          base: "{colors.grey-alpha.200}",
          _bold: "{colors.white-alpha.300}",
          _dark: "{colors.grey.600}",
        },
      },
      "main-pressed": {
        value: {
          base: "{colors.grey-alpha.300}",
          _bold: "{colors.white-alpha.400}",
          _dark: "{colors.grey.500}",
        },
      },
      "on-neutral-subtle": {
        value: { base: "{colors.grey.900}", _bold: "{colors.white}", _dark: "{colors.white}" },
      },
    },
    "inverted-alpha": {
      main: {
        value: {
          base: "{colors.white-alpha.100}",
          _bold: "{colors.grey-alpha.100}",
          _dark: "{colors.grey-alpha.100}",
        },
      },
      "main-active": {
        value: {
          base: "{colors.white-alpha.200}",
          _bold: "{colors.grey-alpha.200}",
          _dark: "{colors.grey-alpha.200}",
        },
      },
      "main-pressed": {
        value: {
          base: "{colors.white-alpha.300}",
          _bold: "{colors.grey-alpha.300}",
          _dark: "{colors.grey-alpha.300}",
        },
      },
      "on-inverted": {
        value: { base: "{colors.white}", _bold: "{colors.grey.900}", _dark: "{colors.grey.900}" },
      },
    },
    popover: {
      main: { value: { base: "{colors.white}", _bold: "{colors.white}", _dark: "{colors.grey.750}" } },
      "main-active": {
        value: { base: "{colors.grey.100}", _bold: "{colors.grey.150}", _dark: "{colors.grey.600}" },
      },
      "main-pressed": {
        value: { base: "{colors.grey.200}", _bold: "{colors.grey.200}", _dark: "{colors.grey.500}" },
      },
      "on-popover": {
        value: { base: "{colors.grey.900}", _bold: "{colors.grey.900}", _dark: "{colors.grey.300}" },
      },
      "on-popover-subtle": {
        value: { base: "{colors.grey.700}", _bold: "{colors.grey.700}", _dark: "{colors.grey.450}" },
      },
    },
    glass: {
      main: {
        value: {
          base: "{colors.white-alpha.800}",
          _bold: "{colors.theme.glass}",
          _dark: "rgba(22, 32, 51, 0.85)",
        },
      },
      "main-active": {
        value: { base: "{colors.white}", _bold: "{colors.theme.dark-main}", _dark: "{colors.grey.900}" },
      },
      "main-pressed": {
        value: {
          base: "{colors.white-alpha.700}",
          _bold: "{colors.theme.glass}",
          _dark: "rgba(22, 32, 51, 0.7)",
        },
      },
      light: {
        description: "Use: card thumbnail (no photos)",
        value: {
          base: "{colors.white-alpha.500}",
          _bold: "{colors.theme.highlight-40}",
          _dark: "rgba(22, 32, 51, 0.6)",
        },
      },
      "on-glass": {
        value: { base: "{colors.grey.900}", _bold: "{colors.white}", _dark: "{colors.white}" },
      },
    },
  },
  boulder: {
    primary: {
      value: {
        base: "{colors.theme.light-main}",
        _bold: "{colors.theme.highlight-40}",
        _dark: "{colors.theme.highlight-20}",
      },
    },
    secondary: {
      value: {
        base: "{colors.theme.light-lightest}",
        _bold: "{colors.theme.accent-alpha}",
        _dark: "{colors.grey.800}",
      },
    },
    surface: {
      value: { base: "{colors.white}", _bold: "{colors.theme.dark-main}", _dark: "{colors.grey.850}" },
    },
    strong: {
      value: {
        base: "{colors.theme.dark-main}",
        _bold: "{colors.white}",
        _dark: "{colors.theme.dark-main}",
      },
    },
    accent: {
      value: {
        base: "{colors.theme.accent}",
        _bold: "{colors.theme.accent}",
        _dark: "{colors.theme.highlight}",
      },
    },
  },
});
