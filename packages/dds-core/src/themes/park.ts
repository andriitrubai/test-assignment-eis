import { defineBrandTheme } from "../lib";

export const park = defineBrandTheme({
  semanticTokens: {
    colors: {
      theme: {
        "dark-main": { value: "{colors.brand.parks.main}" },
        illustrations: {
          main: { value: "{colors.brand.parks.main}" },
          dark: { value: "{colors.brand.parks.dark}" },
          light: { value: "{colors.brand.parks.light}" },
          highlight: { value: "{colors.brand.parks.highlight}" },
          accent: { value: "{colors.brand.parks.accent}" },
        },
        "dark-darkest": { value: "{colors.brand.parks.dark}" },
        "dark-darkest-active": { value: "rgba(8, 18, 14, 1)" },
        "dark-contrast": { value: "{colors.brand.parks.highlight}" },
        highlight: { value: "{colors.brand.parks.highlight}" },
        "highlight-40": { value: "rgba(53, 117, 73, 0.4)" },
        "highlight-20": { value: "rgba(53, 117, 73, 0.2)" },
        "light-main": { value: "{colors.brand.parks.light}" },
        "light-main-lighter": { value: "rgba(236, 241, 227, 1)" },
        "light-main-active": { value: "rgba(209, 218, 190, 1)" },
        "light-main-active-2": { value: "rgba(200, 209, 182, 1)" },
        "light-contrast": { value: "rgba(153, 217, 151, 1)" },
        "light-lightest": { value: "{colors.brand.parks.lightest}" },
        accent: { value: "{colors.brand.parks.accent}" },
        "accent-alpha": { value: "rgba(202, 225, 34, 0.14)" },
        glass: { value: "rgba(29, 68, 50, 0.8)" },
        "dark-focus": { value: "{colors.brand.parks.highlight}" },
        "dark-focus-alpha": { value: "rgba(53, 117, 73, 0.4)" },
        "light-focus": { value: "rgba(153, 217, 151, 1)" },
        "light-focus-alpha": { value: "rgba(153, 217, 151, 0.5)" },
        "dark-main-alpha-0": { value: "rgba(29, 68, 50, 0)" },
        "dark-darkest-alpha-0": { value: "rgba(18, 37, 28, 0)" },
      },
    },
  },
});
