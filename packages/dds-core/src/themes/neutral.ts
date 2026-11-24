import { defineBrandTheme } from "../lib";

export const neutral = defineBrandTheme({
  semanticTokens: {
    colors: {
      theme: {
        "dark-main": { value: "{colors.grey.700}" },
        illustrations: {
          main: { value: "{colors.grey.700}" },
          dark: { value: "{colors.grey.900}" },
          light: { value: "{colors.grey.300}" },
          highlight: { value: "{colors.grey.600}" },
          accent: { value: "{colors.grey.450}" },
        },
        "dark-darkest": { value: "{colors.grey.900}" },
        "dark-darkest-active": { value: "{colors.grey.950}" },
        "dark-contrast": { value: "{colors.grey.500}" },
        highlight: { value: "{colors.grey.600}" },
        "highlight-40": { value: "rgba(71, 85, 105, 0.4)" },
        "highlight-20": { value: "rgba(71, 85, 105, 0.2)" },
        "light-main": { value: "{colors.grey.200}" },
        "light-main-lighter": { value: "{colors.grey.100}" },
        "light-main-active": { value: "rgba(191, 201, 215, 1)" },
        "light-main-active-2": { value: "rgba(179, 190, 205, 1)" },
        "light-contrast": { value: "{colors.grey.500}" },
        "light-lightest": { value: "{colors.grey.50}" },
        accent: { value: "{colors.grey.400}" },
        "accent-alpha": { value: "rgba(148, 163, 184, 0.16)" },
        glass: { value: "rgba(61, 75, 94, 0.8)" },
        "dark-focus": { value: "{colors.grey.600}" },
        "dark-focus-alpha": { value: "rgba(71, 85, 105, 0.4)" },
        "light-focus": { value: "rgba(255, 255, 255, 1)" },
        "light-focus-alpha": { value: "rgba(255, 255, 255, 0.5)" },
        "dark-main-alpha-0": { value: "rgba(61, 75, 94, 0)" },
        "dark-darkest-alpha-0": { value: "rgba(15, 23, 42, 0)" },
      },
    },
  },
});
