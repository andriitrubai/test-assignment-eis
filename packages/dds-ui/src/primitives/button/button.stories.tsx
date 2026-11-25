import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, within } from "storybook/test";
import { Icon } from "@eis/dds-assets";
import { css } from "@eis/dds-core/css";
import { figmaDesign } from "@eis/storybook-utils";
import figmaDestructive from "./__figma__/destructive/figma.json";
import figma from "./__figma__/figma.json";
import { Button } from "./button";

const row = css({ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "4" });

const meta = {
  title: "Primitives/Button",
  component: Button,
  args: { children: "Button" },
  argTypes: {
    tone: { control: "inline-radio", options: ["default", "destructive"] },
    variant: { control: "inline-radio", options: ["primary", "secondary", "tertiary", "glass"] },
    size: { control: "inline-radio", options: ["xs", "sm", "md", "lg"] },
    iconOnly: { control: "boolean" },
    iconLeft: { control: false },
    iconRight: { control: false },
  },
  parameters: { ...figmaDesign(figma) },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  parameters: { ...figmaDesign(figma, { type: "primary", state: "default", size: "md", iconOnly: "false" }) },
};

export const Press: Story = {
  args: { onPress: fn() },
  play: async ({ args, canvasElement, userEvent }) => {
    await userEvent.click(within(canvasElement).getByRole("button"));
    await expect(args.onPress).toHaveBeenCalledOnce();
  },
};

export const Variants: Story = {
  render: (args) => (
    <div className={row}>
      <Button {...args} tone="default" variant="primary" />
      <Button {...args} tone="default" variant="secondary" />
      <Button {...args} tone="default" variant="tertiary" />
      <Button {...args} tone="default" variant="glass" />
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className={row}>
      <Button {...args} tone="default" size="xs" />
      <Button {...args} tone="default" size="sm" />
      <Button {...args} tone="default" size="md" />
      <Button {...args} tone="default" size="lg" />
    </div>
  ),
};

export const WithIcons: Story = {
  render: (args) => (
    <div className={row}>
      <Button {...args} tone="default" iconLeft={<Icon.Heart />} />
      <Button {...args} tone="default" iconRight={<Icon.ArrowRight />} />
      <Button {...args} tone="default" iconLeft={<Icon.Heart />} iconRight={<Icon.ArrowRight />} />
    </div>
  ),
};

export const IconOnly: Story = {
  args: { iconOnly: true, "aria-label": "Like", children: <Icon.Heart /> },
  render: (args) => (
    <div className={row}>
      <Button {...args} tone="default" size="xs" />
      <Button {...args} tone="default" size="sm" />
      <Button {...args} tone="default" size="md" />
      <Button {...args} tone="default" size="lg" />
    </div>
  ),
};

export const Disabled: Story = {
  args: { isDisabled: true },
  render: (args) => (
    <div className={row}>
      <Button {...args} tone="default" variant="primary" />
      <Button {...args} tone="default" variant="secondary" />
      <Button {...args} tone="default" variant="tertiary" />
      <Button {...args} tone="default" variant="glass" />
    </div>
  ),
};

export const Loading: Story = {
  args: { isPending: true, onPress: fn() },
  play: async ({ args, canvasElement, userEvent }) => {
    for (const element of within(canvasElement).getAllByRole("button")) await userEvent.click(element);
    await expect(args.onPress).not.toHaveBeenCalled();
  },
  render: (args) => (
    <div className={row}>
      <Button {...args} tone="default" variant="primary" />
      <Button {...args} tone="default" variant="secondary" />
      <Button {...args} tone="default" variant="tertiary" />
      <Button {...args} tone="default" variant="glass" />
    </div>
  ),
};

export const Destructive: Story = {
  args: { tone: "destructive" },
  parameters: { ...figmaDesign(figmaDestructive) },
  render: ({ children }) => (
    <div className={row}>
      <Button tone="destructive" size="xs">
        {children}
      </Button>
      <Button tone="destructive" size="sm">
        {children}
      </Button>
      <Button tone="destructive">{children}</Button>
      <Button tone="destructive" isPending>
        {children}
      </Button>
      <Button tone="destructive" isDisabled>
        {children}
      </Button>
    </div>
  ),
};
