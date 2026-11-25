import { defineSemanticTokens } from "@pandacss/dev";

export const fonts = defineSemanticTokens.fonts({
  "display-max": { value: "{fonts.headline}" },
  "display-md": { value: "{fonts.headline}" },
  "display-sm": { value: "{fonts.sans}" },
  "heading-max": { value: "{fonts.headline}" },
  "heading-xxl": { value: "{fonts.headline}" },
  "heading-xl": { value: "{fonts.sans}" },
  "heading-lg": { value: "{fonts.sans}" },
  "heading-md": { value: "{fonts.sans}" },
  "heading-sm": { value: "{fonts.sans}" },
});

export const fontWeights = defineSemanticTokens.fontWeights({
  "display-max": { value: "{fontWeights.headline}" },
  "display-md": { value: "{fontWeights.headline}" },
  "display-sm": { value: "{fontWeights.normal}" },
  "heading-max": { value: "{fontWeights.headline}" },
  "heading-xxl": { value: "{fontWeights.headline}" },
  "heading-xl": { value: "{fontWeights.normal}" },
  "heading-lg": { value: "{fontWeights.normal}" },
  "heading-md": { value: "{fontWeights.normal}" },
  "heading-sm": { value: "{fontWeights.normal}" },
});

export const fontSizes = defineSemanticTokens.fontSizes({
  "display-max": { value: { base: "{fontSizes.12xl}", xs: "{fontSizes.max}" } },
  "display-md": { value: { base: "{fontSizes.7xl}", xs: "{fontSizes.10xl}" } },
  "display-sm": { value: { base: "{fontSizes.4xl}", xs: "{fontSizes.5xl}" } },
  "heading-max": { value: { base: "{fontSizes.9xl}", xs: "{fontSizes.12xl}" } },
  "heading-xxl": { value: { base: "{fontSizes.7xl}", xs: "{fontSizes.11xl}" } },
  "heading-xl": { value: { base: "{fontSizes.6xl}", xs: "{fontSizes.8xl}" } },
  "heading-lg": { value: { base: "{fontSizes.5xl}", xs: "{fontSizes.6xl}" } },
  "heading-md": { value: { base: "{fontSizes.4xl}", xs: "{fontSizes.5xl}" } },
  "heading-sm": { value: { base: "{fontSizes.2xl}", xs: "{fontSizes.3xl}" } },
});

export const lineHeights = defineSemanticTokens.lineHeights({
  "display-max": { value: { base: "{lineHeights.12xl}", xs: "{lineHeights.max}" } },
  "display-md": { value: { base: "{lineHeights.7xl}", xs: "{lineHeights.10xl}" } },
  "display-sm": { value: { base: "{lineHeights.4xl}", xs: "{lineHeights.5xl}" } },
  "heading-max": { value: { base: "{lineHeights.9xl}", xs: "{lineHeights.12xl}" } },
  "heading-xxl": { value: { base: "{lineHeights.7xl}", xs: "{lineHeights.11xl}" } },
  "heading-xl": { value: { base: "{lineHeights.6xl}", xs: "{lineHeights.8xl}" } },
  "heading-lg": { value: { base: "{lineHeights.5xl}", xs: "{lineHeights.6xl}" } },
  "heading-md": { value: { base: "{lineHeights.4xl}", xs: "{lineHeights.5xl}" } },
  "heading-sm": { value: { base: "{lineHeights.2xl}", xs: "{lineHeights.3xl}" } },
});

export const letterSpacings = defineSemanticTokens.letterSpacings({
  "display-max": { value: { base: "-1px", xs: "-5px" } },
  "display-md": { value: { base: "-0.1px", xs: "-0.5px" } },
  "display-sm": { value: "0px" },
  "heading-max": { value: { base: "-0.2px", xs: "-1px" } },
  "heading-xxl": { value: { base: "-0.1px", xs: "-0.5px" } },
  "heading-xl": { value: "0px" },
  "heading-lg": { value: "0px" },
  "heading-md": { value: "0px" },
  "heading-sm": { value: "0px" },
});
