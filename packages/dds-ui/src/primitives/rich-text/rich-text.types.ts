import type { RichTextVariantProps } from "@eis/dds-core/recipes";

export type RichTextRootProps = Pick<RichTextVariantProps, "preset" | "color" | "lists">;

export type RichTextParagraphProps = Record<never, never>;

export type RichTextHeadingProps = Record<never, never>;

export type RichTextListProps = Record<never, never>;

export type RichTextListItemProps = Record<never, never>;

export type RichTextBlockquoteProps = Record<never, never>;

export type RichTextInlineProps = Record<never, never>;

export type RichTextLinkProps = {
  external?: boolean;
};
