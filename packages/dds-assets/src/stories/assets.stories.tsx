import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { css } from "@eis/dds-core/css";
import { Flag, Icon, Pictogram } from "..";

const sizes = ["12", "14", "16", "18", "20", "22", "24", "28", "32"] as const;

const row = css({ display: "flex", alignItems: "center", gap: "4", padding: "4" });

const meta = {
  title: "Assets/Usage",
  component: Icon.Heart,
  argTypes: {
    size: { control: "select", options: sizes },
    label: { control: "text" },
  },
} satisfies Meta<typeof Icon.Heart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Decorative: Story = {
  play: async ({ canvasElement }) => {
    const svg = canvasElement.querySelector("svg");

    await expect(svg).toHaveAttribute("aria-hidden", "true");
    await expect(svg?.getBoundingClientRect().width).toBe(24);
  },
};

export const Labelled: Story = {
  args: { label: "Lemmik" },
  play: async ({ canvasElement }) => {
    const svg = within(canvasElement).getByRole("img", { name: "Lemmik" });

    await expect(svg).not.toHaveAttribute("aria-hidden");
  },
};

export const Sizes: Story = {
  render: (args) => (
    <div className={row}>
      {sizes.map((size) => (
        <Icon.Heart key={size} {...args} size={size} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const widths = [...canvasElement.querySelectorAll("svg")].map((svg) => svg.getBoundingClientRect().width);

    await expect(widths).toEqual(sizes.map(Number));
  },
};

export const InheritedColor: Story = {
  render: (args) => (
    <div className={row} style={{ color: "rgb(0, 48, 222)" }}>
      <Icon.Heart {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const path = canvasElement.querySelector("path");

    await expect(path && getComputedStyle(path).stroke).toBe("rgb(0, 48, 222)");
  },
};

export const PictogramStroke: Story = {
  render: () => (
    <div className={row}>
      <Pictogram.Book1 size="48" />
      <Pictogram.Book1 />
      <Pictogram.Book1 size="96" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const paths = [...canvasElement.querySelectorAll("path")];

    await expect(paths.map((path) => getComputedStyle(path).vectorEffect)).toEqual(
      paths.map(() => "non-scaling-stroke"),
    );
    await expect(paths.map((path) => getComputedStyle(path).strokeWidth)).toEqual(paths.map(() => "2px"));
  },
};

export const FlagSizes: Story = {
  render: () => (
    <div className={row}>
      <Flag.Ee size="20" />
      <Flag.Ee size="32" />
      <Flag.Ee />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const widths = [...canvasElement.querySelectorAll("svg")].map((svg) => svg.getBoundingClientRect().width);

    await expect(widths).toEqual([20, 32, 64]);
  },
};
