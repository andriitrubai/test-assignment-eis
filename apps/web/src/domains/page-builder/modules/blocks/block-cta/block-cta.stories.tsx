import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { figmaDesign } from "@eis/storybook-utils";

import figma from "./__figma__/figma.json";

import { blockCtaMocks } from "./block-cta.mock";
import { BlockCtaView } from "./views/block-cta.view";

const meta = {
  title: "Domains/PageBuilder/Blocks/BlockCta",
  component: BlockCtaView,
  parameters: { layout: "fullscreen", ...figmaDesign(figma) },
} satisfies Meta<typeof BlockCtaView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = { args: blockCtaMocks.full };

export const Minimal: Story = { args: blockCtaMocks.minimal };

export const Figma: Story = { args: blockCtaMocks.figma };
