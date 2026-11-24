import { defineBrandTheme } from "../lib";

export const eResidency = defineBrandTheme({
  semanticTokens: {
    colors: {
      theme: {
        "dark-main": { value: "{colors.brand.bays.highlight}" },
        illustrations: {
          main: { value: "{colors.brand.bays.main}" },
          dark: { value: "{colors.brand.bays.dark}" },
          light: { value: "{colors.brand.bays.light}" },
          highlight: { value: "{colors.brand.bays.highlight}" },
          accent: { value: "{colors.brand.bays.accent}" },
        },
        "dark-darkest": { value: "{colors.brand.bays.main}" },
        "dark-darkest-active": { value: "{colors.brand.bays.dark}" },
        "dark-contrast": { value: "{colors.brand.bays.main}" },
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
        glass: { value: "rgba(0, 98, 245, 0.8)" },
        "dark-focus": { value: "{colors.brand.bays.highlight}" },
        "dark-focus-alpha": { value: "rgba(0, 98, 245, 0.4)" },
        "light-focus": { value: "rgba(140, 207, 255, 1)" },
        "light-focus-alpha": { value: "rgba(140, 207, 255, 0.5)" },
        "dark-main-alpha-0": { value: "rgba(0, 98, 245, 0)" },
        "dark-darkest-alpha-0": { value: "rgba(0, 48, 222, 0)" },
      },
    },
  },
});
