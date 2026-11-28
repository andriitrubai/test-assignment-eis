import { css } from "@eis/dds-core/css";
import { typographyDisplay } from "@eis/dds-core/recipes";

export const appNotFoundViewStyles = {
  code: typographyDisplay({ size: "max" }),
  card: css({
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    gap: { base: "6", lg: "2" },
    paddingBlock: "component.card-extended.padding-y",
    paddingInline: "component.card-extended.padding-x",
    background: "bg.surface",
    color: "fg.main",
    borderRadius: "lg",
  }),
  content: css({
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "8",
  }),
  text: css({
    display: "flex",
    flexDirection: "column",
    gap: "6",
    maxWidth: { lg: "container.xl" },
  }),
};
