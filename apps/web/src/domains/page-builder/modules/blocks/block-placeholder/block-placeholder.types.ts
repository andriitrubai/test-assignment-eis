import type { BlockKey } from "../../../models/block.model";

export type BlockPlaceholderProps = {
  blockKey: BlockKey;
  heading: "h1" | "h2";
  title: string | null;
  data: object;
};
