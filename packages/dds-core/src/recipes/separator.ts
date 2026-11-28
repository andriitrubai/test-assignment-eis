import { defineSlotRecipe } from "@pandacss/dev";

const period = 94 + 8 + 176 + 8;

const dash = (length: number): string => `calc(var(--separator-unit) * ${length})`;

export const separator = defineSlotRecipe({
  className: "separator",
  description: "Separator line in the dashed, solid, inline and dot styles, and the row that pairs it with a heading",
  jsx: ["Separator.Root", "Separator.Line"],
  slots: ["root", "line", "track", "stroke"],
  base: {
    root: {
      display: "grid",
      gridTemplateColumns: "auto 1fr",
      columnGap: "4",
    },
    line: {
      display: "flex",
      flexShrink: "0",
    },
    track: {
      position: "relative",
      flexGrow: "1",
      flexShrink: "0",
    },
    stroke: {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
      fill: "none",
      stroke: "border.main",
      strokeWidth: "1",
      strokeLinecap: "round",
    },
  },
  variants: {
    orientation: {
      horizontal: {
        line: { flexDirection: "row" },
        track: { minHeight: "px", containerType: "inline-size" },
        stroke: { "--separator-length": "100cqw" },
      },
      vertical: {
        line: { flexDirection: "column", alignSelf: "stretch" },
        track: { minWidth: "px", containerType: "size" },
        stroke: { "--separator-length": "100cqh" },
      },
    },
    variant: {
      dashed: {
        stroke: {
          "--separator-count": `max(1, round(tan(atan2(var(--separator-length), ${period}px)), 1))`,
          "--separator-unit": `calc(var(--separator-length) / var(--separator-count) / ${period})`,
          strokeDasharray: [dash(94), dash(8), dash(176), dash(8)].join(" "),
          strokeDashoffset: dash(47),
        },
      },
      solid: {},
      dot: {
        line: {
          alignItems: "center",
          justifyContent: "center",
          height: "6",
          color: "fg.muted",
        },
      },
    },
    inline: {
      true: {
        line: { paddingBlock: "custom.inline-separator-y", paddingInline: "1" },
      },
    },
  },
  defaultVariants: { orientation: "horizontal", variant: "dashed", inline: false },
  staticCss: [{ orientation: ["*"] }],
});
