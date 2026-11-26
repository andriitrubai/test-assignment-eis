import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { Logo } from "..";

const meta = {
  title: "Logos/Usage",
  component: Logo.Eis,
  argTypes: {
    label: { control: "text" },
    height: { control: "number" },
  },
} satisfies Meta<typeof Logo.Eis>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Decorative: Story = {
  play: async ({ canvasElement }) => {
    const svg = canvasElement.querySelector("svg");

    await expect(svg).toHaveAttribute("aria-hidden", "true");
    await expect(svg?.getBoundingClientRect().height).toBe(36);
  },
};

export const Labelled: Story = {
  args: { label: "Estonian Business and Innovation Agency" },
  play: async ({ canvasElement }) => {
    const svg = within(canvasElement).getByRole("img", { name: "Estonian Business and Innovation Agency" });

    await expect(svg).not.toHaveAttribute("aria-hidden");
  },
};

export const Scaled: Story = {
  args: { height: 72, width: undefined },
  play: async ({ canvasElement }) => {
    const box = canvasElement.querySelector("svg")?.getBoundingClientRect();

    await expect(box?.height).toBe(72);
    await expect(Math.round(box?.width ?? 0)).toBe(206);
  },
};

export const EstoniaCompact: Story = {
  render: (args) => <Logo.EstoniaCompact {...args} />,
  play: async ({ canvasElement }) => {
    const svg = canvasElement.querySelector("svg");
    const box = svg?.getBoundingClientRect();

    await expect(svg).toHaveAttribute("aria-hidden", "true");
    await expect(box?.width).toBe(94);
    await expect(box?.height).toBe(32);
  },
};
