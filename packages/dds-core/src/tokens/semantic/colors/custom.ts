import { defineSemanticTokens } from "@pandacss/dev";

export const custom = defineSemanticTokens.colors({
  custom: {
    "form-element-bg": {
      value: { base: "{colors.white}", _bold: "{colors.white}", _dark: "{colors.grey.800}" },
    },
    "form-droparea-bg": {
      value: {
        base: "{colors.theme.light-main-lighter}",
        _bold: "{colors.theme.highlight}",
        _dark: "{colors.grey.800}",
      },
    },
    "logo-bg": { value: { base: "{colors.white}", _bold: "{colors.white}", _dark: "{colors.white}" } },
    "form-element-border": {
      value: { base: "{colors.grey.450}", _bold: "{colors.white-alpha.600}", _dark: "{colors.grey.450}" },
    },
    "form-element-border-hover": {
      value: { base: "{colors.grey.600}", _bold: "{colors.white-alpha.800}", _dark: "{colors.grey.400}" },
    },
    "form-element-border-strong": {
      value: { base: "{colors.theme.dark-main}", _bold: "{colors.white}", _dark: "{colors.grey.50}" },
    },
    "form-element-border-error": {
      value: { base: "{colors.error.500}", _bold: "{colors.error.500}", _dark: "{colors.error.500}" },
    },
    "form-element-text": {
      value: { base: "{colors.grey.900}", _bold: "{colors.grey.900}", _dark: "{colors.white}" },
    },
    "form-element-placeholder": {
      value: { base: "{colors.grey.450}", _bold: "{colors.grey.450}", _dark: "{colors.grey.400}" },
    },
    "search-filter-placeholder": {
      value: { base: "{colors.grey.450}", _bold: "{colors.white-alpha.500}", _dark: "{colors.grey.400}" },
    },
    "pressed-overlay-on-light-bg": {
      value: {
        base: "{colors.grey-alpha.200}",
        _bold: "{colors.white-alpha.100}",
        _dark: "{colors.white-alpha.100}",
      },
    },
    "pressed-overlay-on-dark-bg": {
      value: {
        base: "{colors.black-alpha.300}",
        _bold: "{colors.white-alpha.100}",
        _dark: "{colors.white-alpha.100}",
      },
    },
    "table-active": {
      value: {
        base: "{colors.grey-alpha.50}",
        _bold: "{colors.white-alpha.50}",
        _dark: "{colors.white-alpha.50}",
      },
    },
    shadow: {
      value: {
        base: "rgba(14, 23, 42, 0.08)",
        _bold: "rgba(14, 23, 42, 0.1)",
        _dark: "rgba(255, 255, 255, 0.08)",
      },
    },
    "tabs-panel-backdrop": {
      value: {
        base: "{colors.grey.150}",
        _bold: "color-mix(in srgb, {colors.theme.dark-main} 50%, transparent)",
        _dark: "{colors.grey.900}",
      },
    },
  },
});
