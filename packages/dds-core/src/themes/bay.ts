import { defineBrandTheme } from "../lib";

const cta = "active elements, CTA backgrounds";
const hover = "hovers and boulders";
const lightInteractive = "light theme, buttons and interactive elements";
const darkInteractive = "Dark: Buttons and interactive elements";

export const bay = defineBrandTheme({
  semanticTokens: {
    colors: {
      theme: {
        "dark-main": { value: "{colors.brand.bays.main}", description: cta },
        illustrations: {
          main: { value: "{colors.brand.bays.main}" },
          dark: { value: "{colors.brand.bays.dark}" },
          light: { value: "{colors.brand.bays.light}" },
          highlight: { value: "{colors.brand.bays.highlight}" },
          accent: { value: "{colors.brand.bays.accent}" },
        },
        "dark-darkest": { value: "{colors.brand.bays.dark}", description: cta },
        "dark-darkest-active": { value: "rgba(0, 0, 82, 1)", description: cta },
        "dark-contrast": {
          value: "{colors.brand.bays.dark}",
          description: "Graphs, illustrative elements",
        },
        highlight: { value: "{colors.brand.bays.main}", description: "text highlight" },
        "highlight-40": { value: "rgba(0, 98, 245, 0.4)", description: lightInteractive },
        "highlight-20": { value: "rgba(0, 98, 245, 0.2)", description: lightInteractive },
        "light-main": { value: "{colors.brand.bays.light}", description: hover },
        "light-main-lighter": { value: "rgba(231, 241, 254, 1)", description: hover },
        "light-main-active": { value: "rgba(191, 216, 253, 1)", description: hover },
        "light-main-active-2": { value: "rgba(176, 206, 252, 1)", description: hover },
        "light-contrast": { value: "rgba(140, 207, 255, 1)", description: darkInteractive },
        "light-lightest": { value: "{colors.brand.bays.lightest}" },
        accent: { value: "{colors.brand.bays.accent}" },
        "accent-alpha": { value: "rgba(0, 195, 255, 0.24)" },
        glass: { value: "rgba(0, 48, 222, 0.8)", description: cta },
        "dark-focus": { value: "{colors.brand.bays.highlight}", description: lightInteractive },
        "dark-focus-alpha": { value: "rgba(0, 98, 245, 0.4)", description: lightInteractive },
        "light-focus": { value: "rgba(140, 207, 255, 1)", description: darkInteractive },
        "light-focus-alpha": { value: "rgba(140, 207, 255, 0.5)", description: darkInteractive },
        "dark-main-alpha-0": { value: "rgba(0, 48, 222, 0)", description: cta },
        "dark-darkest-alpha-0": { value: "rgba(0, 0, 135, 0)", description: cta },
      },
    },
  },
});
