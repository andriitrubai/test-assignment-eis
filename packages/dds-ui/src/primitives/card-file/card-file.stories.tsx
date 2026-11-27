import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { Icon } from "@eis/dds-assets";
import { css } from "@eis/dds-core/css";
import { figmaDesign } from "@eis/storybook-utils";
import figma from "./__figma__/figma.json";
import { CardFile } from ".";

const frame: CSSProperties = { width: 510, maxWidth: "100%" };
const column = css({ display: "flex", flexDirection: "column", gap: "4" });

const meta = {
  title: "Primitives/CardFile",
  component: CardFile,
  args: { name: "Name.pdf", meta: ["PDF", "132kb", "3.11.2025"], href: "#" },
  argTypes: {
    size: { control: "inline-radio", options: ["md", "lg"] },
  },
  parameters: { ...figmaDesign(figma) },
  render: (args) => (
    <div style={frame}>
      <CardFile {...args} />
    </div>
  ),
} satisfies Meta<typeof CardFile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <div className={column} style={frame}>
      <CardFile {...args} size="md" />
      <CardFile {...args} size="lg" />
    </div>
  ),
};

export const ExternalLink: Story = {
  args: {
    name: "Laenukäenduse taotlusvorm",
    meta: ["Väline link"],
    href: "https://www.eis.ee",
    icon: <Icon.LinkExternal size="20" />,
  },
};

export const LongName: Story = {
  args: {
    name: "Digitaliseerimise teekaardi nõustamis- ja arendustegevuste toetuse taotlemise juhend ettevõtetele, kes soovivad oma protsesse digitaliseerida ja kasvada.pdf",
  },
};

export const Static: Story = {
  args: { href: undefined },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.queryByRole("link")).toBeNull();
    await expect(canvas.getByText("Name.pdf")).toBeVisible();
  },
};

export const Download: Story = {
  args: { href: "/api/assets/1d68cc62-ab89-4486-a745-f639d7ddc1f7", download: "Infotunni slaidid.pdf" },
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole("link");

    await expect(link).toHaveAttribute("download", "Infotunni slaidid.pdf");
    await expect(link).toHaveTextContent("Name.pdf");
    await expect(link).toHaveTextContent("132kb");
  },
};
