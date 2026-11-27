import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { css } from "@eis/dds-core/css";
import { figmaDesign } from "@eis/storybook-utils";
import figma from "./__figma__/figma.json";
import { AspectRatio } from ".";

const frame = { width: 240 };

const row = css({ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "4" });

const box = css({ background: "bg.surface", borderWidth: "1", borderStyle: "dashed", borderColor: "border.strong" });

const ratios = ["1-1", "4-5", "3-4", "2-3", "9-16", "1-2"] as const;

const image =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect width='400' height='300' fill='%23cee2fd'/%3E%3Ccircle cx='200' cy='150' r='90' fill='%23fceec8'/%3E%3C/svg%3E";

const meta = {
  title: "Foundations/AspectRatio",
  component: AspectRatio,
  args: { ratio: "1-1" },
  argTypes: {
    ratio: { control: "select", options: ratios },
    portrait: { control: "boolean" },
  },
  parameters: { ...figmaDesign(figma) },
} satisfies Meta<typeof AspectRatio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div style={frame}>
      <AspectRatio {...args} />
    </div>
  ),
};

export const Ratios: Story = {
  render: () => (
    <div className={row}>
      {ratios.map((ratio) => (
        <div key={ratio} style={frame}>
          <AspectRatio ratio={ratio} className={box} data-testid={`landscape-${ratio}`} />
        </div>
      ))}
      {ratios
        .filter((ratio) => ratio !== "1-1")
        .map((ratio) => (
          <div key={ratio} style={frame}>
            <AspectRatio ratio={ratio} portrait className={box} data-testid={`portrait-${ratio}`} />
          </div>
        ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const size = (id: string) => canvas.getByTestId(id).getBoundingClientRect();

    await expect(size("landscape-9-16").height).toBeCloseTo(135, 0);
    await expect(size("portrait-9-16").height).toBeCloseTo(426.67, 0);
    await expect(size("landscape-1-1").height).toBeCloseTo(240, 0);
  },
};

export const WithImage: Story = {
  args: { ratio: "9-16", portrait: true },
  render: (args) => (
    <div style={frame}>
      <AspectRatio {...args}>
        <img src={image} alt="" />
      </AspectRatio>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const img = canvasElement.querySelector("img");

    await expect(img).not.toBeNull();
    await expect(getComputedStyle(img as HTMLImageElement).objectFit).toBe("cover");
    await expect(img?.getBoundingClientRect().height).toBeCloseTo(426.67, 0);
  },
};
