import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { css } from "@eis/dds-core/css";
import { figmaDesign } from "@eis/storybook-utils";
import photoHorizontal from "./__figma__/card-photo-horizontal.jpg";
import photoVertical from "./__figma__/card-photo-vertical.jpg";
import figma from "./__figma__/figma.json";
import { CardHorizontal } from ".";

const horizontalFrame = css({ width: "[608px]" });
const verticalFrame = css({ width: "[343px]" });
const grid = css({ display: "grid", gridTemplateColumns: "2", gap: "4", maxWidth: "[1232px]" });

const meta = {
  title: "Primitives/CardHorizontal",
  component: CardHorizontal,
  args: {
    headline: "Headline",
    description: "Description",
    image: <img src={photoHorizontal} alt="" />,
    href: "#",
  },
  argTypes: {
    layout: { control: "inline-radio", options: ["horizontal", "vertical", "responsive"] },
  },
  parameters: { ...figmaDesign(figma) },
} satisfies Meta<typeof CardHorizontal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className={args.layout === "vertical" ? verticalFrame : horizontalFrame}>
      <CardHorizontal {...args} />
    </div>
  ),
};

export const Vertical: Story = {
  args: { layout: "vertical", image: <img src={photoVertical} alt="" /> },
  render: Default.render,
};

export const Responsive: Story = {
  args: {
    layout: "responsive",
    headline: "Kasvada\nettevõttena",
    description: "Leia rahastust, eksperdinõu ja praktilist tuge oma ettevõtte kasvatamiseks.",
  },
  render: (args) => (
    <div className={grid}>
      <CardHorizontal {...args} />
      <CardHorizontal {...args} headline="Innoveerida" />
    </div>
  ),
};

export const WithoutLink: Story = {
  args: { href: undefined },
  render: Default.render,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole("link")).toBeNull();
    await expect(within(canvasElement).getByRole("heading", { level: 3, name: "Headline" })).toBeVisible();
  },
};

export const LinkHover: Story = {
  args: { headlineLevel: "h2" },
  render: Default.render,
  play: async ({ canvasElement }) => {
    const heading = within(canvasElement).getByRole("heading", { level: 2, name: "Headline" });
    const link = within(heading).getByRole("link", { name: "Headline" });
    const root = canvasElement.querySelector(".card-horizontal__root");
    await expect(heading).toBeVisible();
    const description = canvasElement.querySelector(".card-horizontal__description");
    const area = description?.getBoundingClientRect();

    await expect(area && document.elementFromPoint(area.left + 4, area.top + 4)).toBe(link);
    await canvasElement.querySelector("img")?.decode();
    await waitFor(async () => {
      await userEvent.unhover(link);
      await userEvent.hover(link);
      await expect(root).toHaveAttribute("data-hovered", "true");
    });
    await userEvent.unhover(link);
    await waitFor(() => expect(root).not.toHaveAttribute("data-hovered"));
  },
};
