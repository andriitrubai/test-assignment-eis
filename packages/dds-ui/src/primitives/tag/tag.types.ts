import type { ReactNode } from "react";
import type { TagVariant, TagVariantProps } from "@eis/dds-core/recipes";

type TagContentProps = {
  size?: TagVariantProps["size"];
  children?: ReactNode;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
};

export type TagRootProps = TagContentProps &
  (
    | {
        tone?: "neutral";
        variant?: "light";
      }
    | {
        tone: Exclude<TagVariant["tone"], "neutral">;
        variant?: TagVariant["variant"];
      }
  );
