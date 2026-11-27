import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { figmaDesign } from "@eis/storybook-utils";

import figma from "./__figma__/figma.json";

import { blockCardsGrid2Mocks } from "./block-cards-grid2.mock";
import { BlockCardsGrid2View } from "./views/block-cards-grid2.view";

const meta = {
  title: "Domains/PageBuilder/Blocks/BlockCardsGrid2",
  component: BlockCardsGrid2View,
  parameters: { layout: "fullscreen", ...figmaDesign(figma) },
} satisfies Meta<typeof BlockCardsGrid2View>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = { args: blockCardsGrid2Mocks.full };

export const Minimal: Story = { args: blockCardsGrid2Mocks.minimal };

export const Figma: Story = { args: blockCardsGrid2Mocks.figma };
