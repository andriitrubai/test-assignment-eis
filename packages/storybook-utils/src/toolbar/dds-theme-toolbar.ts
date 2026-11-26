import type { Renderer } from "storybook/internal/csf";
import { type DocumentAttributeAnnotations, documentAttributes } from "./document-attributes";

const ddsDefaultTheme = "bay";

const ddsColorModes = ["light", "bold", "dark"] as const;

export const ddsThemeToolbar = <TRenderer extends Renderer = Renderer>(
  themes: readonly string[],
): DocumentAttributeAnnotations<TRenderer> =>
  documentAttributes<TRenderer>([
    {
      name: "brandTheme",
      attribute: "data-panda-theme",
      title: "Brand theme",
      icon: "paintbrush",
      items: [ddsDefaultTheme, ...themes].map((theme) => ({ value: theme, title: theme })),
      defaultValue: ddsDefaultTheme,
    },
    {
      name: "colorMode",
      attribute: "data-color-mode",
      title: "Color mode",
      icon: "contrast",
      items: ddsColorModes.map((mode) => ({ value: mode, title: mode })),
      defaultValue: "light",
    },
  ]);
