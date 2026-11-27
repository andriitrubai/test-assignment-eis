import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { figmaDesign } from "@eis/storybook-utils";

import figma from "./__figma__/figma.json";

import photo from "./__figma__/split-banner-photo.webp";
import { blockSplitBannerMocks } from "./block-split-banner.mock";
import { BlockSplitBannerView } from "./views/block-split-banner.view";

const image = { src: photo.src, width: 704, height: 624 };

const meta = {
  title: "Domains/PageBuilder/Blocks/BlockSplitBanner",
  component: BlockSplitBannerView,
  parameters: { layout: "fullscreen", ...figmaDesign(figma) },
} satisfies Meta<typeof BlockSplitBannerView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = { args: { ...blockSplitBannerMocks.full, image } };

export const Reversed: Story = { args: { ...blockSplitBannerMocks.reversed, image } };

export const Minimal: Story = { args: blockSplitBannerMocks.minimal };

export const Figma: Story = { args: { ...blockSplitBannerMocks.figma, image } };
