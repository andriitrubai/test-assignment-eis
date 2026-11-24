import { defineRecipe } from "@pandacss/dev";

export const container = defineRecipe({
  className: "container",
  description: "Page content container with the DDS max width and page padding",
  base: {
    position: "relative",
    boxSizing: "content-box",
    marginInline: "auto",
    paddingInline: "layout.page-padding-x.default",
  },
  variants: {
    width: {
      default: { maxWidth: "layout.content-max-width.default" },
      extended: { maxWidth: "layout.content-max-width.extended" },
    },
  },
  defaultVariants: { width: "default" },
});
