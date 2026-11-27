import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { figmaDesign } from "@eis/storybook-utils";

import figma from "./__figma__/figma.json";
import photo from "./__figma__/hero-photo.jpg";
import { blockHeroMocks } from "./block-hero.mock";
import { BlockHeroView } from "./views/block-hero.view";

const meta = {
  title: "Domains/PageBuilder/Blocks/BlockHero",
  component: BlockHeroView,
  parameters: { layout: "fullscreen", ...figmaDesign(figma) },
} satisfies Meta<typeof BlockHeroView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = { args: blockHeroMocks.full };

export const Minimal: Story = { args: blockHeroMocks.minimal };

export const Figma: Story = {
  args: { ...blockHeroMocks.figma, image: { src: photo.src, width: 1162, height: 808 } },
};
