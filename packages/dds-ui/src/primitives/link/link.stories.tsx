import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";
import { Icon } from "@eis/dds-assets";
import { css } from "@eis/dds-core/css";
import { figmaDesign } from "@eis/storybook-utils";
import figma from "./__figma__/figma.json";
import { Link } from ".";

const column = css({ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "4" });

const meta = {
  title: "Primitives/Link",
  component: Link,
  args: { href: "#", children: "Link" },
  argTypes: {
    size: { control: "inline-radio", options: ["md", "sm"] },
  },
  parameters: { ...figmaDesign(figma) },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithIcon: Story = {
  args: { icon: <Icon.ArrowRight size="18" /> },
};

export const Variants: Story = {
  render: (args) => (
    <div className={column}>
      <Link {...args}>Link md</Link>
      <Link {...args} icon={<Icon.ArrowRight size="18" />}>
        Link md, icon at the end
      </Link>
      <Link {...args} icon={<Icon.Plus size="18" />} iconPosition="start">
        Link md, icon at the start
      </Link>
      <Link {...args} size="sm">
        Link sm
      </Link>
      <Link {...args} size="sm" icon={<Icon.ArrowRight size="16" />}>
        Link sm, icon at the end
      </Link>
      <Link {...args} size="sm" icon={<Icon.Plus size="16" />} iconPosition="start">
        Link sm, icon at the start
      </Link>
    </div>
  ),
};

export const Action: Story = {
  args: { href: undefined, children: "Puhasta", onPress: fn() },
  play: async ({ canvasElement, args }) => {
    const button = within(canvasElement).getByRole("button", { name: "Puhasta" });

    await userEvent.click(button);
    await expect(args.onPress).toHaveBeenCalledOnce();
  },
};

export const Navigation: Story = {
  args: { href: "/teenused" },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("link", { name: "Link" })).toHaveAttribute("href", "/teenused");
  },
};
