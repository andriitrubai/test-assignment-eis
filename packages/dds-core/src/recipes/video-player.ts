import { defineSlotRecipe } from "@pandacss/dev";

export const videoPlayer = defineSlotRecipe({
  className: "video-player",
  description: "DDS 2.0 Video player, static state: a 16:9 cover with a centred play button.",
  slots: ["root", "media", "play", "button"],
  base: {
    root: {
      position: "relative",
      display: "block",
      width: "full",
      aspectRatio: "16-9",
      overflow: "hidden",
      bg: "bg.main",
      outline: "none",
      _focusVisible: {
        outlineStyle: "solid",
        outlineWidth: "2",
        outlineColor: "accessibility.focus-ring",
        outlineOffset: "0.5",
      },
      "&[href]": { cursor: "pointer" },
    },
    media: {
      position: "absolute",
      inset: "0",
      "& img, & video": {
        display: "block",
        width: "full",
        height: "full",
        objectFit: "cover",
      },
    },
    play: {
      position: "absolute",
      inset: "0",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      pointerEvents: "none",
    },
    button: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: "0",
      borderRadius: "full",
      bg: "ui.brand.main",
      color: "ui.brand.on-brand",
    },
  },
  variants: {
    mobile: {
      false: {
        root: { borderRadius: "lg" },
        play: { padding: "8" },
        button: { boxSize: "16", "& > svg": { boxSize: "6" } },
      },
      true: {
        root: { borderRadius: "md" },
        play: { padding: "4" },
        button: { boxSize: "11", "& > svg": { boxSize: "5" } },
      },
    },
  },
  defaultVariants: { mobile: false },
});
