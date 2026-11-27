import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { figmaDesign } from "@eis/storybook-utils";

import figma from "./__figma__/figma.json";

import { blockHeroServiceMocks } from "./block-hero-service.mock";
import { BlockHeroServiceView } from "./views/block-hero-service.view";

const meta = {
  title: "Domains/PageBuilder/Blocks/BlockHeroService",
  component: BlockHeroServiceView,
  parameters: { layout: "fullscreen", ...figmaDesign(figma) },
} satisfies Meta<typeof BlockHeroServiceView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = { args: blockHeroServiceMocks.full };

export const Minimal: Story = { args: blockHeroServiceMocks.minimal };

export const Figma: Story = { args: blockHeroServiceMocks.figma };
