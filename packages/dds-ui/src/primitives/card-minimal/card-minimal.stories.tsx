import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { css } from "@eis/dds-core/css";
import { figmaDesign } from "@eis/storybook-utils";
import figma from "./__figma__/figma.json";
import { CardMinimal } from ".";

const frame: CSSProperties = { width: 395, maxWidth: "100%" };
const column = css({ display: "flex", flexDirection: "column", gap: "4" });

const meta = {
  title: "Primitives/CardMinimal",
  component: CardMinimal,
  args: { headline: "Headline", description: "Description", href: "#" },
  argTypes: {
    layout: { control: "inline-radio", options: ["vertical", "horizontal"] },
  },
  parameters: { ...figmaDesign(figma) },
  render: (args) => (
    <div style={frame}>
      <CardMinimal {...args} />
    </div>
  ),
} satisfies Meta<typeof CardMinimal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Layouts: Story = {
  render: (args) => (
    <div className={column} style={frame}>
      <CardMinimal {...args} layout="vertical" />
      <CardMinimal {...args} layout="horizontal" />
    </div>
  ),
};

export const WithoutDescription: Story = {
  args: { description: undefined, layout: "horizontal" },
};

export const LongText: Story = {
  args: {
    layout: "horizontal",
    headline: "Digitaliseerimise teekaardi nõustamis- ja arendustegevuste toetus ettevõtetele, kes soovivad kasvada",
    description:
      "Toetuse maksimaalne suurus on 35 000 €. Toetust saab kasutada nõustamiseks, teekaardi koostamiseks ja arendustegevusteks, mis aitavad ettevõttel digitaliseerida oma protsesse.",
  },
};

export const Static: Story = {
  args: { href: undefined, layout: "horizontal" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.queryByRole("link")).toBeNull();
    await expect(canvas.getByRole("heading", { level: 3 })).toHaveTextContent("Headline");
  },
};

export const Link: Story = {
  args: { href: "/teenused", layout: "horizontal" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link");

    await expect(link).toHaveAttribute("href", "/teenused");
    await expect(link).toHaveAccessibleName("Headline");
    await expect(canvas.getByRole("heading", { level: 3 })).toContainElement(link);
    const description = canvasElement.querySelector(".card-minimal__description");
    const area = description?.getBoundingClientRect();

    await expect(area && document.elementFromPoint(area.left + 4, area.top + 4)).toBe(link);
  },
};
