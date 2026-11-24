import { defineBrandTheme } from "../lib";

export const eisOld = defineBrandTheme({
  semanticTokens: {
    colors: {
      theme: {
        "dark-main": { value: "{colors.brand.bays.dark}" },
        illustrations: {
          main: { value: "{colors.brand.bays.main}" },
          dark: { value: "{colors.brand.bays.dark}" },
          light: { value: "{colors.brand.bays.light}" },
          highlight: { value: "{colors.brand.bays.highlight}" },
          accent: { value: "{colors.brand.bays.accent}" },
        },
        "dark-darkest": { value: "rgba(0, 0, 82, 1)" },
        "dark-darkest-active": { value: "rgba(0, 0, 57, 1)" },
        "dark-contrast": { value: "rgba(0, 0, 82, 1)" },
        highlight: { value: "{colors.brand.bays.highlight}" },
        "highlight-40": { value: "rgba(0, 98, 245, 0.4)" },
        "highlight-20": { value: "rgba(0, 98, 245, 0.4)" },
        "light-main": { value: "{colors.brand.bays.light}" },
        "light-main-lighter": { value: "rgba(231, 241, 254, 1)" },
        "light-main-active": { value: "rgba(191, 216, 253, 1)" },
        "light-main-active-2": { value: "rgba(176, 206, 252, 1)" },
        "light-contrast": { value: "rgba(140, 207, 255, 1)" },
        "light-lightest": { value: "{colors.brand.bays.lightest}" },
        accent: { value: "{colors.brand.bays.accent}" },
        "accent-alpha": { value: "rgba(0, 195, 255, 0.24)" },
        glass: { value: "rgba(0, 0, 135, 0.8)" },
        "dark-focus": { value: "{colors.brand.bays.highlight}" },
        "dark-focus-alpha": { value: "rgba(0, 98, 245, 0.4)" },
        "light-focus": { value: "rgba(140, 207, 255, 1)" },
        "light-focus-alpha": { value: "rgba(140, 207, 255, 0.5)" },
        "dark-main-alpha-0": { value: "rgba(0, 0, 135, 0)" },
        "dark-darkest-alpha-0": { value: "rgba(0, 0, 82, 0)" },
      },
    },
  },
});
