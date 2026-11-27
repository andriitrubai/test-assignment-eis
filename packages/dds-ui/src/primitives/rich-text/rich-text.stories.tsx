import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { figmaDesign } from "@eis/storybook-utils";
import figmaBlockquote from "./__figma__/blockquote/figma.json";
import figmaBulletedList from "./__figma__/bulleted-list/figma.json";
import figmaBulletedListGroup from "./__figma__/bulleted-list-group/figma.json";
import figmaBulletedListItem from "./__figma__/bulleted-list-item/figma.json";
import figmaLink from "./__figma__/link/figma.json";
import figmaNumberedListGroup from "./__figma__/numbered-list-group/figma.json";
import figmaNumberedListItem from "./__figma__/numbered-list-item/figma.json";
import figmaOrderedList from "./__figma__/ordered-list/figma.json";
import { RichText } from ".";

const quote =
  "Continually unleash technically sound products before installed base opportunities. Holisticly harness granular e-business.";

const frame = (width: number): CSSProperties => ({ width, maxWidth: "100%" });

const meta = {
  title: "Primitives/RichText",
  component: RichText.Root,
  args: { preset: "lg", color: "main" },
  argTypes: {
    preset: { control: "inline-radio", options: ["xl", "lg", "base", "sm"] },
    color: { control: "inline-radio", options: ["main", "muted"] },
    lists: { control: "inline-radio", options: ["default", "group"] },
  },
} satisfies Meta<typeof RichText.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Article: Story = {
  render: (args) => (
    <div style={frame(784)}>
      <RichText.Root {...args}>
        <RichText.Paragraph>
          Aitame ettevõtetel <RichText.Strong>areneda</RichText.Strong>, laieneda{" "}
          <RichText.Emphasis>välisturgudele</RichText.Emphasis> ja kujundada{" "}
          <RichText.Underline>paremat</RichText.Underline> elukeskkonda. <RichText.Strike>Vana tekst.</RichText.Strike>
        </RichText.Paragraph>
        <RichText.Heading component="h2">Heading 2</RichText.Heading>
        <RichText.Heading component="h3">Heading 3</RichText.Heading>
        <RichText.Paragraph>
          Loe lähemalt <RichText.Link href="#">teenustest</RichText.Link> või{" "}
          <RichText.Link href="https://eis.ee" target="_blank" rel="noopener noreferrer" external>
            EIS kodulehelt
          </RichText.Link>
          .
        </RichText.Paragraph>
        <RichText.List>
          <RichText.ListItem>Laenukäendus</RichText.ListItem>
          <RichText.ListItem>Eksport</RichText.ListItem>
        </RichText.List>
        <RichText.Heading component="h4">Heading 4</RichText.Heading>
        <RichText.List component="ol">
          <RichText.ListItem>Esimene samm</RichText.ListItem>
          <RichText.ListItem>Teine samm</RichText.ListItem>
        </RichText.List>
        <RichText.Blockquote>{quote}</RichText.Blockquote>
      </RichText.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole("heading", { level: 2, name: "Heading 2" })).toBeVisible();
    await expect(canvas.getAllByRole("list")).toHaveLength(2);
    await expect(canvas.getByRole("link", { name: "EIS kodulehelt" })).toHaveAttribute("target", "_blank");
  },
};

export const Presets: Story = {
  render: () => (
    <div style={{ ...frame(784), display: "flex", flexDirection: "column", gap: 48 }}>
      {(["xl", "lg", "base", "sm"] as const).map((preset) => (
        <RichText.Root key={preset} preset={preset}>
          <RichText.Paragraph>
            Preset {preset}: <RichText.Strong>bold</RichText.Strong>, <RichText.Link href="#">link</RichText.Link>.
          </RichText.Paragraph>
          <RichText.List>
            <RichText.ListItem>List item</RichText.ListItem>
            <RichText.ListItem>List item</RichText.ListItem>
          </RichText.List>
        </RichText.Root>
      ))}
      <RichText.Root preset={{ base: "base", xs: "lg" }} color="muted">
        <RichText.Paragraph>Responsive preset, base below xs and lg from xs, muted.</RichText.Paragraph>
      </RichText.Root>
    </div>
  ),
};

export const BulletedList: Story = {
  parameters: { ...figmaDesign(figmaBulletedList) },
  render: (args) => (
    <div style={frame(555)}>
      <RichText.Root {...args}>
        <RichText.List>
          <RichText.ListItem>List item</RichText.ListItem>
          <RichText.ListItem>List item</RichText.ListItem>
          <RichText.ListItem>List item</RichText.ListItem>
        </RichText.List>
      </RichText.Root>
    </div>
  ),
};

export const OrderedList: Story = {
  parameters: { ...figmaDesign(figmaOrderedList) },
  render: (args) => (
    <div style={frame(555)}>
      <RichText.Root {...args}>
        <RichText.List component="ol">
          <RichText.ListItem>List item</RichText.ListItem>
          <RichText.ListItem>List item</RichText.ListItem>
          <RichText.ListItem>List item</RichText.ListItem>
        </RichText.List>
      </RichText.Root>
    </div>
  ),
};

export const GroupBulletedList: Story = {
  args: { lists: "group" },
  parameters: { ...figmaDesign(figmaBulletedListGroup) },
  render: (args) => (
    <div style={frame(555)}>
      <RichText.Root {...args}>
        <RichText.List>
          <RichText.ListItem>List item</RichText.ListItem>
          <RichText.ListItem>List item</RichText.ListItem>
          <RichText.ListItem>List item</RichText.ListItem>
        </RichText.List>
      </RichText.Root>
    </div>
  ),
};

export const GroupOrderedList: Story = {
  args: { lists: "group" },
  parameters: { ...figmaDesign(figmaNumberedListGroup) },
  render: (args) => (
    <div style={frame(555)}>
      <RichText.Root {...args}>
        <RichText.List component="ol">
          <RichText.ListItem>List item</RichText.ListItem>
          <RichText.ListItem>List item</RichText.ListItem>
          <RichText.ListItem>List item</RichText.ListItem>
        </RichText.List>
      </RichText.Root>
    </div>
  ),
};

export const GroupBulletedListItem: Story = {
  args: { lists: "group" },
  parameters: { ...figmaDesign(figmaBulletedListItem) },
  render: (args) => (
    <div style={frame(522)}>
      <RichText.Root {...args}>
        <RichText.List>
          <RichText.ListItem>List item</RichText.ListItem>
        </RichText.List>
      </RichText.Root>
    </div>
  ),
};

export const GroupOrderedListItem: Story = {
  args: { lists: "group" },
  parameters: { ...figmaDesign(figmaNumberedListItem) },
  render: (args) => (
    <div style={frame(522)}>
      <RichText.Root {...args}>
        <RichText.List component="ol">
          <RichText.ListItem>List item</RichText.ListItem>
        </RichText.List>
      </RichText.Root>
    </div>
  ),
};

export const Blockquote: Story = {
  parameters: { ...figmaDesign(figmaBlockquote) },
  render: (args) => (
    <div style={frame(784)}>
      <RichText.Root {...args}>
        <RichText.Blockquote>{quote}</RichText.Blockquote>
      </RichText.Root>
    </div>
  ),
};

export const BlockquoteMobile: Story = {
  parameters: { ...figmaDesign(figmaBlockquote) },
  render: (args) => (
    <div style={frame(312)}>
      <RichText.Root {...args}>
        <RichText.Blockquote>{quote}</RichText.Blockquote>
      </RichText.Root>
    </div>
  ),
};

export const Link: Story = {
  parameters: { ...figmaDesign(figmaLink) },
  render: (args) => (
    <div style={{ display: "flex" }}>
      <RichText.Root {...args}>
        <RichText.Paragraph>
          <RichText.Link href="#">Inline link</RichText.Link>
        </RichText.Paragraph>
      </RichText.Root>
    </div>
  ),
};

export const LinkExternal: Story = {
  parameters: { ...figmaDesign(figmaLink) },
  render: (args) => (
    <div style={{ display: "flex" }}>
      <RichText.Root {...args}>
        <RichText.Paragraph>
          <RichText.Link href="#" external>
            Inline link
          </RichText.Link>
        </RichText.Paragraph>
      </RichText.Root>
    </div>
  ),
};
