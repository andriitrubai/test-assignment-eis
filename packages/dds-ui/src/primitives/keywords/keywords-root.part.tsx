import { cx } from "@eis/dds-core/css";
import { keywords } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { KeywordsRootProps } from "./keywords.types";

export const KeywordsRoot = createComponent<KeywordsRootProps>()({
  element: "div",
  Render: (Component, { wrap, className, ...props }) => (
    <Component className={cx(keywords({ wrap }), className)} {...props} />
  ),
});

KeywordsRoot.displayName = "Keywords";
