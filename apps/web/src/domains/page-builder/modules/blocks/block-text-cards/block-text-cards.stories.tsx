import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { figmaDesign } from "@eis/storybook-utils";

import figma from "./__figma__/figma.json";

import { blockTextCardsMocks } from "./block-text-cards.mock";
import { BlockTextCardsView } from "./views/block-text-cards.view";

const meta = {
  title: "Domains/PageBuilder/Blocks/BlockTextCards",
  component: BlockTextCardsView,
  parameters: { layout: "fullscreen", ...figmaDesign(figma) },
} satisfies Meta<typeof BlockTextCardsView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = { args: blockTextCardsMocks.full };

export const Minimal: Story = { args: blockTextCardsMocks.minimal };

export const Figma: Story = { args: blockTextCardsMocks.figma };
