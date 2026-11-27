import { defineRecipe } from "@pandacss/dev";

const landscapes = {
  "1-1": "1-1",
  "4-5": "5-4",
  "3-4": "4-3",
  "2-3": "3-2",
  "9-16": "16-9",
  "1-2": "2-1",
} as const;

type Ratio = keyof typeof landscapes;

const ratios = Object.keys(landscapes) as Ratio[];

export const aspectRatio = defineRecipe({
  className: "aspect-ratio",
  description: "Box with a fixed aspect ratio, landscape by default, whose image or video fills it",
  jsx: ["AspectRatio"],
  base: {
    position: "relative",
    width: "100%",
    overflow: "hidden",
    "& > img, & > video, & > picture": {
      display: "block",
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },
  },
  variants: {
    ratio: Object.fromEntries(ratios.map((ratio) => [ratio, {}])) as Record<Ratio, object>,
    portrait: {
      true: {},
      false: {},
    },
  },
  compoundVariants: ratios.flatMap((ratio) => [
    { ratio, portrait: false, css: { aspectRatio: landscapes[ratio] } },
    { ratio, portrait: true, css: { aspectRatio: ratio } },
  ]),
  defaultVariants: { ratio: "1-1", portrait: false },
});
