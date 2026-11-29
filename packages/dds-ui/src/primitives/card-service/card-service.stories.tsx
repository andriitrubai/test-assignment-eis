import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { Icon } from "@eis/dds-assets";
import { css } from "@eis/dds-core/css";
import { figmaDesign } from "@eis/storybook-utils";
import figma from "./__figma__/figma.json";
import { Keywords } from "../keywords";
import { Tag } from "../tag";
import { CardService } from ".";

const frame: CSSProperties = { width: 343, maxWidth: "100%" };
const wideFrame: CSSProperties = { width: 480, maxWidth: "100%" };
const grid = css({ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "4" });

const keywords = (
  <Keywords wrap={false}>
    <Tag tone="brand" size="sm">
      Grant
    </Tag>
  </Keywords>
);

const meta = {
  title: "Primitives/CardService",
  component: CardService,
  args: {
    headline: "Heading",
    description: "Description",
    icon: <Icon.Leaf size="48" />,
    keywords,
    meta: ["Grant: 2 million", "Own contribution: 15-30%"],
    href: "#",
  },
  parameters: { ...figmaDesign(figma) },
  render: (args) => (
    <div style={frame}>
      <CardService {...args} />
    </div>
  ),
} satisfies Meta<typeof CardService>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongText: Story = {
  args: {
    headline: "Digitaliseerimise teekaardi nõustamis- ja arendustegevuste toetus ettevõtetele, kes soovivad kasvada",
    description: "Toetus digitaliseerimise teekaardis kavandatud nõustamis- ja arendustegevuste elluviimiseks.",
    meta: ["Suurim toetus: 35 000 €", "Omafinantseering: 30-50%"],
  },
};

export const Grid: Story = {
  render: (args) => (
    <div className={grid} style={{ width: 976, maxWidth: "100%" }}>
      <CardService {...args} />
      <CardService {...args} headline="Digitaliseerimise teekaardi nõustamis- ja arendustegevuste toetus" />
      <CardService {...args} icon={<Icon.Ai size="48" />} meta={undefined} />
      <CardService {...args} description={undefined} />
    </div>
  ),
};

export const Wide: Story = {
  render: (args) => (
    <div style={wideFrame}>
      <CardService {...args} />
    </div>
  ),
};

export const Static: Story = {
  args: { href: undefined },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.queryByRole("link")).toBeNull();
    await expect(canvas.getByRole("heading", { level: 3 })).toHaveTextContent("Heading");
  },
};

export const Link: Story = {
  args: { href: "/teenused/laenukaeendus" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link");

    await expect(link).toHaveAttribute("href", "/teenused/laenukaeendus");
    await expect(link).toHaveAccessibleName("Heading");
    await expect(canvas.getByRole("heading", { level: 3 })).toContainElement(link);
    const description = canvasElement.querySelector(".card-service__description");
    const area = description?.getBoundingClientRect();

    await expect(area && document.elementFromPoint(area.left + 4, area.top + 4)).toBe(link);
  },
};
