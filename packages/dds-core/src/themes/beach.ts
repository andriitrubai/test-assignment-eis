import { defineBrandTheme } from "../lib";

export const beach = defineBrandTheme({
  semanticTokens: {
    colors: {
      theme: {
        "dark-main": { value: "{colors.brand.beaches.main}" },
        illustrations: {
          main: { value: "{colors.brand.beaches.main}" },
          dark: { value: "{colors.brand.beaches.dark}" },
          light: { value: "{colors.brand.beaches.light}" },
          highlight: { value: "{colors.brand.beaches.highlight}" },
          accent: { value: "{colors.brand.beaches.accent}" },
        },
        "dark-darkest": { value: "{colors.brand.beaches.dark}" },
        "dark-darkest-active": { value: "rgba(26, 8, 18, 1)" },
        "dark-contrast": { value: "{colors.brand.beaches.highlight}" },
        highlight: { value: "{colors.brand.beaches.highlight}" },
        "highlight-40": { value: "rgba(175, 66, 102, 0.4)" },
        "highlight-20": { value: "rgba(175, 66, 102, 0.2)" },
        "light-main": { value: "{colors.brand.beaches.light}" },
        "light-main-lighter": { value: "rgba(255, 235, 219, 1)" },
        "light-main-active": { value: "rgba(253, 204, 167, 1)" },
        "light-main-active-2": { value: "rgba(250, 193, 152, 1)" },
        "light-contrast": { value: "rgba(236, 119, 135, 1)" },
        "light-lightest": { value: "{colors.brand.beaches.lightest}" },
        accent: { value: "{colors.brand.beaches.accent}" },
        "accent-alpha": { value: "rgba(255, 117, 75, 0.16)" },
        glass: { value: "rgba(101, 38, 75, 0.8)" },
        "dark-focus": { value: "{colors.brand.beaches.highlight}" },
        "dark-focus-alpha": { value: "rgba(175, 66, 102, 0.4)" },
        "light-focus": { value: "rgba(250, 193, 152, 1)" },
        "light-focus-alpha": { value: "rgba(250, 193, 152, 0.5)" },
        "dark-main-alpha-0": { value: "rgba(101, 38, 75, 0)" },
        "dark-darkest-alpha-0": { value: "rgba(54, 18, 39, 0)" },
      },
    },
  },
});
