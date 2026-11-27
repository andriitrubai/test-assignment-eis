import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { figmaDesign } from "@eis/storybook-utils";

import figma from "./__figma__/figma.json";
import figmaNumbers from "./__figma__/numbers/figma.json";

import photo from "./__figma__/hero-with-numbers-photo.jpg";
import { blockHeroWithNumbersMocks } from "./block-hero-with-numbers.mock";
import { BlockHeroWithNumbersHeroView } from "./views/block-hero-with-numbers-hero.view";
import { BlockHeroWithNumbersNumbersView } from "./views/block-hero-with-numbers-numbers.view";
import { BlockHeroWithNumbersView } from "./views/block-hero-with-numbers.view";

const image = { src: photo.src, width: 1280, height: 854 };

const meta = {
  title: "Domains/PageBuilder/Blocks/BlockHeroWithNumbers",
  component: BlockHeroWithNumbersView,
  parameters: { layout: "fullscreen", ...figmaDesign(figma) },
} satisfies Meta<typeof BlockHeroWithNumbersView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Figma: Story = { args: { ...blockHeroWithNumbersMocks.figma, image } };

export const Minimal: Story = { args: blockHeroWithNumbersMocks.minimal };

export const FigmaHero: Story = {
  args: { ...blockHeroWithNumbersMocks.figma, image },
  render: ({ items: _items, ...hero }) => <BlockHeroWithNumbersHeroView {...hero} />,
};

export const FigmaNumbers: Story = {
  parameters: { ...figmaDesign(figmaNumbers) },
  args: blockHeroWithNumbersMocks.figma,
  render: ({ items }) => <BlockHeroWithNumbersNumbersView items={items} />,
};
