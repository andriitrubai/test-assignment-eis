import { defineBrandTheme } from "../lib";

export const waterfall = defineBrandTheme({
  semanticTokens: {
    colors: {
      theme: {
        "dark-main": { value: "{colors.brand.islands.main}" },
        illustrations: {
          main: { value: "{colors.brand.islands.main}" },
          dark: { value: "{colors.brand.islands.dark}" },
          light: { value: "{colors.brand.islands.light}" },
          highlight: { value: "{colors.brand.islands.highlight}" },
          accent: { value: "{colors.brand.islands.accent}" },
        },
        "dark-darkest": { value: "{colors.brand.islands.dark}" },
        "dark-darkest-active": { value: "rgba(24, 2, 46, 1)" },
        "dark-contrast": { value: "{colors.brand.islands.highlight}" },
        highlight: { value: "{colors.brand.islands.highlight}" },
        "highlight-40": { value: "rgba(155, 83, 189, 0.4)" },
        "highlight-20": { value: "rgba(155, 83, 189, 0.2)" },
        "light-main": { value: "{colors.brand.islands.light}" },
        "light-main-lighter": { value: "rgba(242, 237, 247, 1)" },
        "light-main-active": { value: "rgba(215, 200, 229, 1)" },
        "light-main-active-2": { value: "rgba(201, 182, 219, 1)" },
        "light-contrast": { value: "rgba(240, 171, 211, 1)" },
        "light-lightest": { value: "{colors.brand.islands.lightest}" },
        accent: { value: "{colors.brand.islands.accent}" },
        "accent-alpha": { value: "rgba(252, 94, 199, 0.16)" },
        glass: { value: "rgba(76, 22, 130, 0.8)" },
        "dark-focus": { value: "{colors.brand.islands.highlight}" },
        "dark-focus-alpha": { value: "rgba(155, 83, 189, 0.4)" },
        "light-focus": { value: "rgba(255, 194, 229, 1)" },
        "light-focus-alpha": { value: "rgba(240, 171, 211, 0.5)" },
        "dark-main-alpha-0": { value: "rgba(76, 22, 130, 0)" },
        "dark-darkest-alpha-0": { value: "rgba(47, 14, 79, 0)" },
      },
    },
  },
});
