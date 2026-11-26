import type { SeparatorVariant } from "@eis/dds-core/recipes";
import type { Typography } from "../../foundations";

export type SeparatorRootProps = Record<never, never>;

export type SeparatorHeadingProps = Omit<Typography.Heading.Props, "size">;

export type SeparatorLineProps =
  | {
      orientation?: SeparatorVariant["orientation"];
      variant?: Exclude<SeparatorVariant["variant"], "dot">;
      inline?: false;
    }
  | {
      orientation: "vertical";
      variant: "solid";
      inline: true;
    }
  | {
      orientation?: never;
      variant: "dot";
      inline?: never;
    };
