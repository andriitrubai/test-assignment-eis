import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { expect } from "storybook/test";
import { css } from "@eis/dds-core/css";
import { figmaDesign } from "@eis/storybook-utils";
import figma from "./__figma__/figma.json";
import { Tag } from "../tag";
import { Keywords } from ".";

const frame: CSSProperties = { width: 324, maxWidth: "100%" };
const narrowFrame: CSSProperties = { width: 200, maxWidth: "100%" };
const column = css({ display: "flex", flexDirection: "column", gap: "6" });

const labels = ["IT sector", "Fashion", "Nature"];
const manyLabels = ["IT sector", "Fashion", "Nature", "Tourism", "Food industry"];

const tags = (items: readonly string[]) =>
  items.map((label) => (
    <Tag key={label} tone="brand">
      {label}
    </Tag>
  ));

const meta = {
  title: "Primitives/Keywords",
  component: Keywords,
  args: { children: tags(labels) },
  argTypes: {
    wrap: { control: "boolean" },
  },
  parameters: { ...figmaDesign(figma) },
  render: (args) => (
    <div style={frame}>
      <Keywords {...args} />
    </div>
  ),
} satisfies Meta<typeof Keywords>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WrapModes: Story = {
  render: () => (
    <div className={column} style={narrowFrame}>
      <Keywords wrap>{tags(manyLabels)}</Keywords>
      <Keywords wrap={false}>{tags(manyLabels)}</Keywords>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [wrapping, oneRow] = canvasElement.querySelectorAll<HTMLElement>(".keywords");
    const tagHeight = oneRow?.firstElementChild?.getBoundingClientRect().height ?? 0;
    await expect(wrapping?.getBoundingClientRect().height).toBeGreaterThan(tagHeight);
    await expect(oneRow?.getBoundingClientRect().height).toBe(tagHeight);
  },
};
