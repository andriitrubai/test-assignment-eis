import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { Icon } from "@eis/dds-assets";
import { css } from "@eis/dds-core/css";
import { figmaDesign } from "@eis/storybook-utils";
import figma from "./__figma__/figma.json";
import { Tag } from ".";

const column = css({ display: "flex", flexDirection: "column", gap: "3" });
const row = css({ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "2" });

const meta = {
  title: "Primitives/Tag",
  component: Tag,
  args: { children: "Tag" },
  argTypes: {
    tone: { control: "inline-radio", options: ["neutral", "brand", "error", "success", "info"] },
    variant: { control: "inline-radio", options: ["light", "strong"] },
    size: { control: "inline-radio", options: ["md", "sm"] },
  },
  parameters: { ...figmaDesign(figma) },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Tones: Story = {
  render: () => (
    <div className={column}>
      <div className={row}>
        <Tag>Neutral</Tag>
        <Tag tone="brand">Brand</Tag>
        <Tag tone="error">Error</Tag>
        <Tag tone="success">Success</Tag>
        <Tag tone="info">Info</Tag>
      </div>
      <div className={row}>
        <Tag tone="brand" variant="strong">
          Brand
        </Tag>
        <Tag tone="error" variant="strong">
          Error
        </Tag>
        <Tag tone="success" variant="strong">
          Success
        </Tag>
        <Tag tone="info" variant="strong">
          Info
        </Tag>
      </div>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className={row}>
      <Tag size="md">Medium</Tag>
      <Tag size="sm">Small</Tag>
    </div>
  ),
};

export const WithIcons: Story = {
  args: {
    iconLeft: <Icon.Check2 size="12" />,
    iconRight: <Icon.Faq size="12" />,
  },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("Tag")).toBeVisible();
  },
};
