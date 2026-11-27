import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { figmaDesign } from "@eis/storybook-utils";

import figma from "./__figma__/figma.json";
import photo from "./__figma__/block-list-image-photo.webp";
import { blockListImageMocks } from "./block-list-image.mock";
import { BlockListImageView } from "./views/block-list-image.view";

const meta = {
  title: "Domains/PageBuilder/Blocks/BlockListImage",
  component: BlockListImageView,
  parameters: { layout: "fullscreen", ...figmaDesign(figma) },
} satisfies Meta<typeof BlockListImageView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = { args: blockListImageMocks.full };

export const Minimal: Story = { args: blockListImageMocks.minimal };

export const Reversed: Story = {
  args: { ...blockListImageMocks.full, direction: "rtl", image: { src: photo.src, width: 600, height: 600 } },
};

export const Figma: Story = {
  args: { ...blockListImageMocks.full, image: { src: photo.src, width: 600, height: 600 } },
};
