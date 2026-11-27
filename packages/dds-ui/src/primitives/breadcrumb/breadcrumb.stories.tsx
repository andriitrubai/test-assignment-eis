import type { CSSProperties, ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { css } from "@eis/dds-core/css";
import { figmaDesign } from "@eis/storybook-utils";
import figma from "./__figma__/figma.json";
import figmaItem from "./__figma__/item/figma.json";
import { Breadcrumb } from ".";

const frames: Record<NonNullable<Breadcrumb.Root.Props["variant"]>, CSSProperties> = {
  default: { width: 508, maxWidth: "100%" },
  mobile: { width: 256, maxWidth: "100%" },
  "back-only": { width: 256, maxWidth: "100%" },
};

const itemList = css({ display: "inline-flex", margin: "0", padding: "0", listStyle: "none" });

const crumbs = (count: number) =>
  Array.from({ length: count }, (_, index) => (
    <Breadcrumb.Item key={index} href={index === count - 1 ? undefined : "#"}>
      Breadcrumb
    </Breadcrumb.Item>
  ));

const meta = {
  title: "Primitives/Breadcrumb",
  component: Breadcrumb.Root,
  args: { variant: "default" },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "mobile", "back-only"] },
  },
  parameters: { ...figmaDesign(figma) },
  render: ({ variant = "default", ...args }) => (
    <div style={frames[variant]}>
      <Breadcrumb.Root {...args} variant={variant}>
        {crumbs(variant === "default" ? 6 : 3)}
      </Breadcrumb.Root>
    </div>
  ),
} satisfies Meta<typeof Breadcrumb.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Mobile: Story = {
  args: { variant: "mobile" },
};

export const BackOnly: Story = {
  args: { variant: "back-only", backLabel: "Tagasi" },
  render: (args) => (
    <Breadcrumb.Root {...args}>
      <Breadcrumb.Item href="/">Ettevõte Eestis</Breadcrumb.Item>
      <Breadcrumb.Item href="/teenused">Kasva ettevõttena</Breadcrumb.Item>
      <Breadcrumb.Item href="/teenused/laenukaendus">Laenukäendus</Breadcrumb.Item>
    </Breadcrumb.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getAllByRole("link")).toHaveLength(1);
    await expect(canvas.getByRole("link", { name: "Tagasi" })).toHaveAttribute("href", "/teenused");
  },
};

export const Short: Story = {
  render: (args) => (
    <Breadcrumb.Root {...args}>
      <Breadcrumb.Item href="/">Ettevõte Eestis</Breadcrumb.Item>
      <Breadcrumb.Item href="/teenused">Kasva ettevõttena</Breadcrumb.Item>
    </Breadcrumb.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const navigation = canvas.getByRole("navigation", { name: "Breadcrumb" });

    await expect(within(navigation).getAllByRole("listitem")).toHaveLength(2);
    await expect(canvas.getByRole("link", { name: "Kasva ettevõttena" })).toHaveAttribute("aria-current", "page");
    await expect(canvas.getByRole("link", { name: "Ettevõte Eestis" })).not.toHaveAttribute("aria-current");
  },
};

export const Expand: Story = {
  render: (args) => (
    <Breadcrumb.Root {...args} expandLabel="Näita kõiki">
      {crumbs(6)}
    </Breadcrumb.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getAllByRole("listitem")).toHaveLength(5);
    await userEvent.click(canvas.getByRole("button", { name: "Näita kõiki" }));
    await expect(canvas.getAllByRole("listitem")).toHaveLength(6);
    await expect(canvas.queryByRole("button")).toBeNull();
  },
};

export const Item: Story = {
  parameters: { ...figmaDesign(figmaItem) },
  args: {
    children: (
      <Breadcrumb.Item href="#" isCurrent={false}>
        Breadcrumb
      </Breadcrumb.Item>
    ),
  },
  render: ({ children }) => <ol className={itemList}>{children as ReactNode}</ol>,
};

export const Items: Story = {
  parameters: { ...figmaDesign(figmaItem) },
  render: () => (
    <ol
      className={css({ display: "flex", alignItems: "center", gap: "6", margin: "0", padding: "0", listStyle: "none" })}
    >
      <Breadcrumb.Item href="#" isCurrent={false}>
        Link
      </Breadcrumb.Item>
      <Breadcrumb.Ellipsis />
      <Breadcrumb.Item href="#">Link Current</Breadcrumb.Item>
      <Breadcrumb.Item>Current without link</Breadcrumb.Item>
    </ol>
  ),
};
