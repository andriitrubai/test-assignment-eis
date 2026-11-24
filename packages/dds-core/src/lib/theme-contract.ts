import { defineThemeContract } from "@pandacss/dev";

const role = { value: "" };

export const defineBrandTheme = defineThemeContract({
  semanticTokens: {
    colors: {
      theme: {
        "dark-main": role,
        illustrations: {
          main: role,
          dark: role,
          light: role,
          highlight: role,
          accent: role,
        },
        "dark-darkest": role,
        "dark-darkest-active": role,
        "dark-contrast": role,
        highlight: role,
        "highlight-40": role,
        "highlight-20": role,
        "light-main": role,
        "light-main-lighter": role,
        "light-main-active": role,
        "light-main-active-2": role,
        "light-contrast": role,
        "light-lightest": role,
        accent: role,
        "accent-alpha": role,
        glass: role,
        "dark-focus": role,
        "dark-focus-alpha": role,
        "light-focus": role,
        "light-focus-alpha": role,
        "dark-main-alpha-0": role,
        "dark-darkest-alpha-0": role,
      },
    },
  },
});
