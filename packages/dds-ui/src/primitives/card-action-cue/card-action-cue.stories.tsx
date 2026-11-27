import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { Icon } from "@eis/dds-assets";
import { css } from "@eis/dds-core/css";
import { figmaDesign } from "@eis/storybook-utils";
import figma from "./__figma__/figma.json";
import { CardActionCue } from ".";

const row = css({ display: "flex", alignItems: "center", gap: "3" });
const glassBackdrop = css({ display: "flex", alignItems: "center", gap: "3", padding: "4", bg: "ui.brand.main" });

const meta = {
  title: "Primitives/CardActionCue",
  component: CardActionCue,
  argTypes: {
    type: { control: "inline-radio", options: ["default", "glass"] },
    size: { control: "inline-radio", options: ["small", "large"] },
    isHovered: { control: "boolean" },
  },
  parameters: { ...figmaDesign(figma) },
} satisfies Meta<typeof CardActionCue>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className={row}>
      <CardActionCue size="small" />
      <CardActionCue size="large" />
    </div>
  ),
};

export const Types: Story = {
  render: () => (
    <div className={glassBackdrop}>
      <CardActionCue />
      <CardActionCue isHovered />
      <CardActionCue type="glass" />
      <CardActionCue type="glass" isHovered />
    </div>
  ),
};

export const CustomIcon: Story = {
  args: { icon: <Icon.Download size="20" /> },
  play: async ({ canvasElement }) => {
    const cue = canvasElement.querySelector("[data-origin-component]");
    await expect(cue).toHaveAttribute("aria-hidden", "true");
    await expect(within(canvasElement).queryByRole("img")).toBeNull();
  },
};
