import { defineRecipe } from "@pandacss/dev";

export const container = defineRecipe({
  className: "container",
  description: "Page content container with the DDS max width and page padding",
  base: {
    position: "relative",
    boxSizing: "content-box",
    marginInline: "auto",
  },
  variants: {
    width: {
      default: {
        maxWidth: "layout.content-max-width.default",
        paddingInline: "layout.page-padding-x.default",
      },
      extended: {
        maxWidth: "layout.content-max-width.extended",
        paddingInline: "layout.page-padding-x.extended",
      },
    },
  },
  defaultVariants: { width: "default" },
});
