import type {
  RichTextBlockquoteProps,
  RichTextHeadingProps,
  RichTextInlineProps,
  RichTextLinkProps,
  RichTextListItemProps,
  RichTextListProps,
  RichTextParagraphProps,
  RichTextRootProps,
} from "./rich-text.types";

export { RichTextRoot as Root } from "./rich-text-root.part";
export { RichTextParagraph as Paragraph } from "./rich-text-paragraph.part";
export { RichTextHeading as Heading } from "./rich-text-heading.part";
export { RichTextList as List } from "./rich-text-list.part";
export { RichTextListItem as ListItem } from "./rich-text-list-item.part";
export { RichTextBlockquote as Blockquote } from "./rich-text-blockquote.part";
export { RichTextStrong as Strong } from "./rich-text-strong.part";
export { RichTextEmphasis as Emphasis } from "./rich-text-emphasis.part";
export { RichTextUnderline as Underline } from "./rich-text-underline.part";
export { RichTextStrike as Strike } from "./rich-text-strike.part";
export { RichTextLink as Link } from "./rich-text-link.part";

export declare namespace Root {
  type Props = RichTextRootProps;
}

export declare namespace Paragraph {
  type Props = RichTextParagraphProps;
}

export declare namespace Heading {
  type Props = RichTextHeadingProps;
}

export declare namespace List {
  type Props = RichTextListProps;
}

export declare namespace ListItem {
  type Props = RichTextListItemProps;
}

export declare namespace Blockquote {
  type Props = RichTextBlockquoteProps;
}

export declare namespace Strong {
  type Props = RichTextInlineProps;
}

export declare namespace Emphasis {
  type Props = RichTextInlineProps;
}

export declare namespace Underline {
  type Props = RichTextInlineProps;
}

export declare namespace Strike {
  type Props = RichTextInlineProps;
}

export declare namespace Link {
  type Props = RichTextLinkProps;
}
