import { cx } from "@eis/dds-core/css";
import { section } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { SectionRootProps } from "./section.types";

export const SectionRoot = createComponent<SectionRootProps>()({
  element: "section",
  Render: (Component, { paddingY, className, ...props }) => (
    <Component className={cx(section({ paddingY }), className)} {...props} />
  ),
});

SectionRoot.displayName = "Section";
