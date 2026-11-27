import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { figmaDesign } from "@eis/storybook-utils";
import figma from "./__figma__/figma.json";
import { BackgroundPattern } from ".";

const frame = (mobile: boolean | undefined) => ({
  position: "relative" as const,
  width: mobile ? 626 : 1424,
  height: 821,
});

const meta = {
  title: "Foundations/BackgroundPattern",
  component: BackgroundPattern,
  args: { pattern: "3" },
  argTypes: {
    pattern: { control: "inline-radio", options: ["3"] },
    mobile: { control: "inline-radio", options: [undefined, true, false] },
  },
  parameters: { layout: "fullscreen", ...figmaDesign(figma) },
  render: (args) => (
    <div style={frame(args.mobile)}>
      <BackgroundPattern {...args} />
    </div>
  ),
} satisfies Meta<typeof BackgroundPattern>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { mobile: false },
};

export const Mobile: Story = {
  args: { mobile: true },
  play: async ({ canvasElement }) => {
    const boulders = [...canvasElement.querySelectorAll("svg")].filter((svg) => svg.getBoundingClientRect().width > 0);

    await expect(boulders).toHaveLength(1);
  },
};

export const Responsive: Story = {
  render: (args) => (
    <div style={{ position: "relative", width: "100%", height: 821 }}>
      <BackgroundPattern {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector("[aria-hidden='true']");

    await expect(root).not.toBeNull();
    await expect(getComputedStyle(root as Element).pointerEvents).toBe("none");
  },
};
