import { defineBrandTheme } from "../lib";

export const bog = defineBrandTheme({
  semanticTokens: {
    colors: {
      theme: {
        "dark-main": { value: "{colors.brand.bogs.main}" },
        illustrations: {
          main: { value: "{colors.brand.bogs.main}" },
          dark: { value: "{colors.brand.bogs.dark}" },
          light: { value: "{colors.brand.bogs.light}" },
          highlight: { value: "{colors.brand.bogs.highlight}" },
          accent: { value: "{colors.brand.bogs.accent}" },
        },
        "dark-darkest": { value: "{colors.brand.bogs.dark}" },
        "dark-darkest-active": { value: "rgba(5, 22, 33, 1)" },
        "dark-contrast": { value: "{colors.brand.bogs.highlight}" },
        highlight: { value: "{colors.brand.bogs.highlight}" },
        "highlight-40": { value: "rgba(42, 136, 182, 0.4)" },
        "highlight-20": { value: "rgba(42, 136, 182, 0.2)" },
        "light-main": { value: "{colors.brand.bogs.light}" },
        "light-main-lighter": { value: "rgba(221, 243, 243, 1)" },
        "light-main-active": { value: "rgba(175, 217, 222, 1)" },
        "light-main-active-2": { value: "rgba(160, 211, 219, 1)" },
        "light-contrast": { value: "rgba(114, 205, 231, 1)" },
        "light-lightest": { value: "{colors.brand.bogs.lightest}" },
        accent: { value: "{colors.brand.bogs.accent}" },
        "accent-alpha": { value: "rgba(81, 222, 62, 0.12)" },
        glass: { value: "rgba(25, 79, 118, 0.8)" },
        "dark-focus": { value: "{colors.brand.bogs.highlight}" },
        "dark-focus-alpha": { value: "rgba(42, 136, 182, 0.4)" },
        "light-focus": { value: "rgba(197, 241, 243, 1)" },
        "light-focus-alpha": { value: "rgba(186, 230, 232, 0.5)" },
        "dark-main-alpha-0": { value: "rgba(25, 79, 118, 0)" },
        "dark-darkest-alpha-0": { value: "rgba(13, 40, 59, 0)" },
      },
    },
  },
});
