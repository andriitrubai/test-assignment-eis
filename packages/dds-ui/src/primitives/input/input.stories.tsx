import type { CSSProperties, ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { Icon } from "@eis/dds-assets";
import { css } from "@eis/dds-core/css";
import { figmaDesign } from "@eis/storybook-utils";
import figmaAddon from "./__figma__/addon/figma.json";
import figma from "./__figma__/figma.json";
import figmaSearch from "./__figma__/search/figma.json";
import { Typography } from "../../foundations";
import { Button } from "../button";
import { Separator } from "../separator";
import { Input } from ".";

const frame: CSSProperties = { width: 420, maxWidth: "100%" };
const column = css({ display: "flex", flexDirection: "column", gap: "6" });
const row = css({ display: "flex", alignItems: "center", gap: "4", height: "7" });

const meta = {
  title: "Primitives/Input",
  component: Input.Root,
  args: { label: "Label" },
  argTypes: {
    size: { control: "inline-radio", options: ["md", "sm"] },
    isDisabled: { control: "boolean" },
    isInvalid: { control: "boolean" },
    isSkeleton: { control: "boolean" },
  },
  parameters: { ...figmaDesign(figma) },
  render: (args) => (
    <div style={frame}>
      <Input.Root {...args} />
    </div>
  ),
} satisfies Meta<typeof Input.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <div className={column} style={frame}>
      <Input.Root {...args} size="md" placeholder="Placeholder" />
      <Input.Root {...args} size="sm" placeholder="Placeholder" />
    </div>
  ),
};

export const WithDescription: Story = {
  args: { description: "Optional supporting text", placeholder: "Placeholder" },
};

export const Required: Story = {
  args: { isRequired: true, validationBehavior: "aria", placeholder: "Placeholder" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole("textbox", { name: "Label" })).toBeRequired();
    await expect(canvas.getByText("*")).toHaveAttribute("aria-hidden", "true");
  },
};

export const Optional: Story = {
  args: { optionalLabel: "Optional", placeholder: "Placeholder" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole("textbox", { name: "Label (Optional)" })).not.toBeRequired();
    await expect(canvas.getByText("(Optional)")).toBeVisible();
  },
};

export const Invalid: Story = {
  args: { defaultValue: "Content", isInvalid: true, errorMessage: "This is an error message" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole("textbox", { name: "Label" })).toHaveAttribute("aria-invalid", "true");
    await expect(canvas.getByText("This is an error message")).toBeVisible();
  },
};

export const Disabled: Story = {
  args: { defaultValue: "Content", isDisabled: true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("textbox", { name: "Label" })).toBeDisabled();
  },
};

export const Skeleton: Story = {
  args: { isSkeleton: true },
};

export const WithAddons: Story = {
  args: {
    placeholder: "Search",
    leftAddons: (
      <Input.Addon>
        <Icon.Search size="16" />
      </Input.Addon>
    ),
    rightAddons: (
      <Input.Addon>
        <Button size="xs">Search</Button>
      </Input.Addon>
    ),
  },
};

export const Typing: Story = {
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole("textbox", { name: "Label" });

    await userEvent.type(field, "Estonia");
    await expect(field).toHaveValue("Estonia");
  },
};

export const Addon: Story = {
  parameters: { ...figmaDesign(figmaAddon) },
  args: { children: <Icon.Search size="16" /> },
  render: ({ children, style }) => (
    <Input.Addon style={style as CSSProperties | undefined}>{children as ReactNode}</Input.Addon>
  ),
};

export const AddonVariants: Story = {
  parameters: { ...figmaDesign(figmaAddon) },
  render: () => (
    <div className={row}>
      <Input.Addon>
        <Icon.Search size="16" />
      </Input.Addon>
      <Input.Addon>
        <Typography.Text component="span" size="sm">
          https://
        </Typography.Text>
      </Input.Addon>
      <Input.Addon>
        <Separator.Line orientation="vertical" variant="solid" />
      </Input.Addon>
      <Input.Addon>
        <Button size="xs">Button</Button>
      </Input.Addon>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByText("https://")).toBeVisible();
    await expect(canvas.getByRole("separator")).toHaveAttribute("aria-orientation", "vertical");
    await expect(canvas.getByRole("button", { name: "Button" })).toBeVisible();
  },
};

export const Search: Story = {
  parameters: { ...figmaDesign(figmaSearch) },
  render: () => (
    <div style={frame}>
      <Input.Search aria-label="Search" placeholder="Search" />
    </div>
  ),
};

const submitSearch = fn();

export const SearchSubmit: Story = {
  render: () => (
    <div style={frame}>
      <Input.Search label="Mida sa otsid?" placeholder="Search" submitLabel="Otsi" onSubmit={submitSearch} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    submitSearch.mockClear();
    const canvas = within(canvasElement);
    const field = canvas.getByRole("searchbox", { name: "Mida sa otsid?" });

    await userEvent.type(field, "Estonia");
    await userEvent.click(canvas.getByRole("button", { name: "Otsi" }));
    await expect(submitSearch).toHaveBeenCalledWith("Estonia");
    await expect(field).toHaveValue("Estonia");

    await userEvent.click(canvas.getByRole("button", { name: "Clear search" }));
    await expect(field).toHaveValue("");

    await userEvent.type(field, "Eksport{enter}");
    await expect(submitSearch).toHaveBeenLastCalledWith("Eksport");
  },
};

const submitSearchWithoutButton = fn();

export const SearchWithoutSubmit: Story = {
  render: () => (
    <div style={frame}>
      <Input.Search aria-label="Search" placeholder="Search" hideSubmit onSubmit={submitSearchWithoutButton} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    submitSearchWithoutButton.mockClear();
    const canvas = within(canvasElement);
    const field = canvas.getByRole("searchbox", { name: "Search" });

    await expect(canvas.queryByRole("button", { name: "Search" })).toBeNull();
    await expect(canvas.getByRole("button", { name: "Clear search" })).toBeVisible();

    await userEvent.type(field, "Eksport{enter}");
    await expect(submitSearchWithoutButton).toHaveBeenCalledWith("Eksport");
  },
};
