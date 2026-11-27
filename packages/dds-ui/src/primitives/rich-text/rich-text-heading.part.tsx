import { cx } from "@eis/dds-core/css";
import { richText, typographyHeading } from "@eis/dds-core/recipes";
import { createComponent } from "@eis/dds-utils";
import type { RichTextHeadingProps } from "./rich-text.types";

const levels = {
  h2: { level: "2", size: "md" },
  h3: { level: "3", size: "sm" },
  h4: { level: "4", size: "xs" },
} as const;

export const RichTextHeading = createComponent<RichTextHeadingProps>()({
  element: "h2",
  polymorphic: ["h2", "h3", "h4"],
  Render: (Component, { className, ...props }) => {
    const tag: string = Component;
    const { level, size } = tag === "h3" ? levels.h3 : tag === "h4" ? levels.h4 : levels.h2;

    return (
      <Component
        data-rich-text-heading=""
        className={cx(typographyHeading({ size }), richText({ level }).heading, className)}
        {...props}
      />
    );
  },
});

RichTextHeading.displayName = "RichText.Heading";
