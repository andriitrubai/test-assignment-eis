import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { css } from "@eis/dds-core/css";
import { figmaDesign } from "@eis/storybook-utils";
import figma from "./__figma__/figma.json";
import figmaHeading from "./__figma__/heading/figma.json";
import figmaInline from "./__figma__/inline/figma.json";
import figmaVertical from "./__figma__/vertical/figma.json";
import { Typography } from "../../foundations";
import { Separator } from ".";

const column = css({ display: "flex", flexDirection: "column", gap: "8" });
const row = css({ display: "flex", alignItems: "center", gap: "2" });

const frame = ({ orientation, variant, inline }: Separator.Line.Props): CSSProperties => {
  if (variant === "dot") return { display: "flex" };
  if (orientation === "vertical") return { display: "flex", height: inline ? 24 : 95 };
  return { width: 264 };
};

const meta = {
  title: "Primitives/Separator",
  component: Separator.Line,
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    variant: { control: "inline-radio", options: ["dashed", "solid", "dot"] },
    inline: { control: "boolean" },
  },
  parameters: { ...figmaDesign(figma) },
} satisfies Meta<typeof Separator.Line>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Line: Story = {
  render: (args) => (
    <div style={frame(args)}>
      <Separator.Line {...args} />
    </div>
  ),
};

export const Styles: Story = {
  render: () => (
    <div className={column}>
      <Separator.Line />
      <Separator.Line variant="solid" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getAllByRole("separator")).toHaveLength(2);
  },
};

export const Vertical: Story = {
  parameters: { ...figmaDesign(figmaVertical) },
  render: () => (
    <div className={row} style={{ height: 207, gap: 144 }}>
      <Separator.Line orientation="vertical" />
      <Separator.Line orientation="vertical" variant="solid" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [first] = within(canvasElement).getAllByRole("separator");

    await expect(first).toHaveAttribute("aria-orientation", "vertical");
    await expect(first?.getBoundingClientRect().height).toBe(207);
  },
};

export const Inline: Story = {
  parameters: { ...figmaDesign(figmaInline) },
  render: () => (
    <div className={column}>
      <div className={row}>
        <Typography.Text color="muted">Mari Maasikas</Typography.Text>
        <Separator.Line variant="dot" />
        <Typography.Text color="muted">May 2025</Typography.Text>
        <Separator.Line variant="dot" />
        <Typography.Text color="muted">1 min</Typography.Text>
      </div>
      <div className={row}>
        <Typography.Text color="muted">Mari Maasikas</Typography.Text>
        <Separator.Line orientation="vertical" variant="solid" inline />
        <Typography.Text color="muted">Chief Executive Officer</Typography.Text>
        <Separator.Line orientation="vertical" variant="solid" inline />
        <Typography.Text color="muted">Startup Enterprise</Typography.Text>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getAllByRole("separator")).toHaveLength(4);
  },
};

export const Heading: Story = {
  parameters: { ...figmaDesign(figmaHeading) },
  render: () => (
    <div style={{ width: 1232, maxWidth: "100%" }}>
      <Separator.Root>
        <Separator.Heading>Key industries</Separator.Heading>
        <Separator.Line />
      </Separator.Root>
    </div>
  ),
};

export const HeadingLevel: Story = {
  render: () => (
    <Separator.Root>
      <Separator.Heading component="h3">Key industries</Separator.Heading>
      <Separator.Line />
    </Separator.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole("heading", { level: 3, name: "Key industries" })).toBeVisible();
    await expect(canvas.getByRole("separator")).toBeVisible();
  },
};
