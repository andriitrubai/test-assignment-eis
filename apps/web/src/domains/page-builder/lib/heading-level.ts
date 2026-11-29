import type { BlockHeadingLevel } from "../models/block-definition.model";

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export const defaultBlockHeadingLevel: BlockHeadingLevel = 2;

export const toHeadingTag = (baseLevel: 2 | 3 | 4 | 5, sectionLevel: BlockHeadingLevel): HeadingTag =>
  `h${baseLevel - (2 - sectionLevel)}` as HeadingTag;
