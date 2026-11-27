import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { blockHeroMocks } from "./block-hero.mock";
import { BlockHeroView } from "./views/block-hero.view";

const meta = {
  title: "Domains/PageBuilder/Blocks/BlockHero",
  component: BlockHeroView,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof BlockHeroView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = { args: blockHeroMocks.full };

export const Minimal: Story = { args: blockHeroMocks.minimal };
