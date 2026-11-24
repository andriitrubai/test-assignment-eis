import { defineSemanticTokens } from "@pandacss/dev";

export const status = defineSemanticTokens.colors({
  error: {
    main: { value: { base: "{colors.error.500}", _bold: "{colors.error.25}", _dark: "{colors.error.25}" } },
    "main-active": {
      value: { base: "{colors.error.600}", _bold: "{colors.error.100}", _dark: "{colors.error.100}" },
    },
    "main-pressed": {
      value: { base: "{colors.error.700}", _bold: "{colors.error.50}", _dark: "{colors.error.50}" },
    },
    "on-main": {
      value: { base: "{colors.white}", _bold: "{colors.error.500}", _dark: "{colors.error.500}" },
    },
    subtle: {
      value: { base: "{colors.error-alpha.100}", _bold: "{colors.error.25}", _dark: "{colors.error.50}" },
    },
    "subtle-active": {
      value: { base: "{colors.error-alpha.200}", _bold: "{colors.error.100}", _dark: "{colors.error.200}" },
    },
    "subtle-pressed": {
      value: { base: "{colors.error-alpha.300}", _bold: "{colors.error.50}", _dark: "{colors.error.100}" },
    },
    "on-subtle": {
      value: { base: "{colors.error.600}", _bold: "{colors.error.500}", _dark: "{colors.error.500}" },
    },
  },
  success: {
    main: {
      value: { base: "{colors.success.500}", _bold: "{colors.success.25}", _dark: "{colors.success.25}" },
    },
    "main-active": {
      value: { base: "{colors.success.600}", _bold: "{colors.success.100}", _dark: "{colors.success.100}" },
    },
    "main-pressed": {
      value: { base: "{colors.success.700}", _bold: "{colors.success.50}", _dark: "{colors.success.200}" },
    },
    "on-main": {
      value: { base: "{colors.white}", _bold: "{colors.success.500}", _dark: "{colors.success.500}" },
    },
    subtle: {
      value: {
        base: "{colors.success-alpha.100}",
        _bold: "{colors.success.25}",
        _dark: "{colors.success.25}",
      },
    },
    "subtle-active": {
      value: {
        base: "{colors.success-alpha.200}",
        _bold: "{colors.success.100}",
        _dark: "{colors.success.100}",
      },
    },
    "subtle-pressed": {
      value: {
        base: "{colors.success-alpha.300}",
        _bold: "{colors.success.50}",
        _dark: "{colors.success.200}",
      },
    },
    "on-subtle": {
      value: { base: "{colors.success.600}", _bold: "{colors.success.500}", _dark: "{colors.success.500}" },
    },
  },
  info: {
    main: {
      description: "interactive elements (link, buttons, tabs, radio buttons etc). Default",
      value: { base: "{colors.info.500}", _bold: "{colors.info.25}", _dark: "{colors.info.25}" },
    },
    "main-active": {
      description: "interactive elements. Hover",
      value: { base: "{colors.info.600}", _bold: "{colors.info.100}", _dark: "{colors.info.100}" },
    },
    "main-pressed": {
      description: "interactive elements. active/pressed",
      value: { base: "{colors.info.700}", _bold: "{colors.info.50}", _dark: "{colors.info.200}" },
    },
    "on-main": {
      description: "interactive elements. active/pressed",
      value: { base: "{colors.white}", _bold: "{colors.info.500}", _dark: "{colors.info.500}" },
    },
    subtle: {
      description: "interactive elements (link, buttons, tabs, radio buttons etc). Default",
      value: { base: "{colors.info-alpha.100}", _bold: "{colors.info.25}", _dark: "{colors.info.25}" },
    },
    "subtle-active": {
      description: "interactive elements. Hover",
      value: { base: "{colors.info-alpha.200}", _bold: "{colors.info.100}", _dark: "{colors.info.100}" },
    },
    "subtle-pressed": {
      description: "interactive elements. Hover",
      value: { base: "{colors.info-alpha.300}", _bold: "{colors.info.50}", _dark: "{colors.info.200}" },
    },
    "on-subtle": {
      description: "interactive elements. active/pressed",
      value: { base: "{colors.info.600}", _bold: "{colors.info.500}", _dark: "{colors.info.500}" },
    },
  },
  warning: {
    main: {
      value: { base: "{colors.warning.500}", _bold: "{colors.warning.25}", _dark: "{colors.warning.25}" },
    },
    "main-active": {
      value: { base: "{colors.warning.600}", _bold: "{colors.warning.100}", _dark: "{colors.warning.100}" },
    },
    "main-pressed": {
      value: { base: "{colors.warning.700}", _bold: "{colors.warning.50}", _dark: "{colors.warning.200}" },
    },
    "on-main": {
      value: { base: "{colors.white}", _bold: "{colors.warning.500}", _dark: "{colors.warning.500}" },
    },
    subtle: {
      value: {
        base: "{colors.warning-alpha.100}",
        _bold: "{colors.warning.25}",
        _dark: "{colors.warning.25}",
      },
    },
    "subtle-active": {
      value: {
        base: "{colors.warning-alpha.200}",
        _bold: "{colors.warning.100}",
        _dark: "{colors.warning.100}",
      },
    },
    "subtle-pressed": {
      value: {
        base: "{colors.warning-alpha.300}",
        _bold: "{colors.warning.50}",
        _dark: "{colors.warning.200}",
      },
    },
    "on-subtle": {
      value: { base: "{colors.warning.600}", _bold: "{colors.warning.500}", _dark: "{colors.warning.500}" },
    },
  },
  attention: {
    subtle: {
      value: { base: "{colors.yellow-alpha.100}", _bold: "{colors.yellow.25}", _dark: "{colors.yellow.25}" },
    },
    "subtle-active": {
      value: { base: "{colors.yellow-alpha.200}", _bold: "{colors.yellow.100}", _dark: "{colors.yellow.100}" },
    },
    "subtle-pressed": {
      value: { base: "{colors.yellow-alpha.300}", _bold: "{colors.yellow.50}", _dark: "{colors.yellow.200}" },
    },
    "on-subtle": {
      value: { base: "{colors.yellow.700}", _bold: "{colors.yellow.700}", _dark: "{colors.yellow.700}" },
    },
  },
  disabled: {
    fg: {
      value: {
        base: "{colors.grey-alpha.300}",
        _bold: "{colors.white-alpha.300}",
        _dark: "{colors.white-alpha.300}",
      },
    },
    bg: {
      value: {
        base: "{colors.grey-alpha.100}",
        _bold: "{colors.white-alpha.100}",
        _dark: "{colors.white-alpha.100}",
      },
    },
  },
});
