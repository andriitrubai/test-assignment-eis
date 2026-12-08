import { defineSemanticTokens } from "@pandacss/dev";

export const spacing = defineSemanticTokens.spacing({
  grid: {
    page: {
      gap: { value: { base: "{spacing.4}", xs: "{spacing.8}", lg: "{spacing.8}" } },
      margin: { value: { base: "{spacing.4}", xs: "{spacing.8}", lg: "{spacing.26}", xl: "{spacing.0}" } },
    },
    gap: {
      xs: { value: "{spacing.4}" },
      sm: { value: "{spacing.6}" },
      md: { value: "{spacing.8}" },
      lg: { value: "{spacing.12}" },
    },
  },
  layout: {
    "page-padding-x": {
      default: { value: { base: "{spacing.4}", xs: "{spacing.8}", lg: "{spacing.26}" } },
      extended: { value: { base: "{spacing.4}", xs: "{spacing.8}" } },
    },
    "section-padding-y": {
      lg: {
        description: "Section: hero",
        value: { base: "{spacing.16}", xs: "{spacing.28}", lg: "{spacing.32}" },
      },
      md: { description: "default", value: "{spacing.16}" },
      sm: { description: "Extended hero sections", value: "{spacing.4}" },
    },
    navbar: {
      "bar-offset": { description: "Navbar: offset between the top bar and the glass bar", value: "{spacing.4}" },
      "scroll-gap": { description: "Navbar: gap between the navbar and a scrolled-to element", value: "{spacing.2}" },
    },
    "stack-gap": {
      xs: {
        description: "Use: between interactive cards in the carrousel",
        value: "{spacing.4}",
      },
      sm: {
        description: "Use: between interactive cards (blog, event, navigational etc)",
        value: { base: "{spacing.4}", xs: "{spacing.6}" },
      },
      md: {
        description: "Use: between items (data display)",
        value: { base: "{spacing.4}", xs: "{spacing.8}" },
      },
      lg: {
        description: "Use: between items with large inner padding or content dense (profile item)",
        value: { base: "{spacing.4}", xs: "{spacing.12}" },
      },
    },
  },
  component: {
    "card-extended": {
      "padding-x": { value: { base: "{spacing.6}", xs: "{spacing.10}", lg: "{spacing.18}" } },
      "padding-y": { value: { base: "{spacing.12}", xs: "{spacing.16}", lg: "{spacing.24}" } },
      "padding-y-sm": { value: { base: "{spacing.12}", xs: "{spacing.14}", lg: "{spacing.16}" } },
    },
    default: {
      "padding-x-xl": {
        description: "Extra large feature cards",
        value: { base: "{spacing.4}", xs: "{spacing.12}" },
      },
      "padding-x-lg": { value: { base: "{spacing.4}", xs: "{spacing.8}" } },
      "padding-x": { value: { base: "{spacing.4}", xs: "{spacing.6}" } },
      "padding-x-sm": { value: "{spacing.4}" },
    },
  },
  custom: {
    "inline-separator-y": {
      description: "Temporary deviation from DDS: block padding of the inline separator line, 3px in Figma",
      value: "0.1875rem",
    },
  },
  "application-layout": {
    "page-padding-with-sidebar": { value: { base: "{spacing.4}", lg: "{spacing.6}" } },
    "page-padding-without-sidebar": { value: { base: "{spacing.4}", lg: "{spacing.12}" } },
  },
});

export const sizes = defineSemanticTokens.sizes({
  layout: {
    "content-max-width": {
      default: { value: "{sizes.container.6xl}" },
      extended: { value: "{sizes.container.7xl}" },
    },
    navbar: {
      "top-bar-height": { description: "Navbar: minimum height of the top bar", value: "{sizes.11}" },
      "bar-height": { description: "Navbar: minimum height of the glass bar", value: "{sizes.14}" },
      height: {
        description: "Navbar: total height of the top bar, the glass bar offset and the glass bar",
        value:
          "calc({sizes.layout.navbar.top-bar-height} + {spacing.layout.navbar.bar-offset} + {sizes.layout.navbar.bar-height})",
      },
      "scroll-offset-fallback": {
        description: "Navbar: design-height scroll padding, used until the measured --navbar-scroll-offset is set",
        value: "calc({sizes.layout.navbar.height} + {spacing.layout.navbar.scroll-gap})",
      },
    },
  },
  "application-layout": {
    "content-max-width": { value: "82rem" },
  },
});
