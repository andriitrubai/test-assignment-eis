import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { figmaDesign } from "@eis/storybook-utils";

import figma from "./__figma__/figma.json";

import { blockSplitContentMocks } from "./block-split-content.mock";
import { BlockSplitContentView } from "./views/block-split-content.view";

const meta = {
  title: "Domains/PageBuilder/Blocks/BlockSplitContent",
  component: BlockSplitContentView,
  parameters: { layout: "fullscreen", ...figmaDesign(figma) },
} satisfies Meta<typeof BlockSplitContentView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = { args: blockSplitContentMocks.full };

export const Minimal: Story = { args: blockSplitContentMocks.minimal };

export const Figma: Story = { args: blockSplitContentMocks.figma };
