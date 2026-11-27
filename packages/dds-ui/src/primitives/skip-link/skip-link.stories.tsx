import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { css } from "@eis/dds-core/css";
import { Typography } from "../../foundations";
import { SkipLink } from ".";

const page = css({ display: "flex", flexDirection: "column", gap: "4", padding: "8" });

const target = css({ padding: "4", bg: "bg.surface", _focus: { outline: "none" } });

const meta = {
  title: "Primitives/SkipLink",
  component: SkipLink,
  args: { href: "#skip-link-target", children: "Skip to main content" },
  argTypes: { href: { control: false } },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "First focusable element of the page. Visually hidden until it receives keyboard focus, then moves focus to the main content.",
      },
    },
  },
  render: (args) => (
    <div className={page}>
      <SkipLink {...args} />
      <a href="#navigation">Navigation link</a>
      <main id="skip-link-target" tabIndex={-1} className={target}>
        <Typography.Text>Main content</Typography.Text>
      </main>
    </div>
  ),
} satisfies Meta<typeof SkipLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole("link", { name: "Skip to main content" });
    const rect = link.getBoundingClientRect();

    await expect(link.tagName).toBe("A");
    await expect(link).toHaveAttribute("href", "#skip-link-target");
    await expect(rect.width).toBeLessThanOrEqual(1);
    await expect(rect.height).toBeLessThanOrEqual(1);
  },
};

export const Focused: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole("link", { name: "Skip to main content" });

    await userEvent.tab();
    await expect(link).toHaveFocus();
    await expect(link.getBoundingClientRect().width).toBeGreaterThan(1);
    await expect(getComputedStyle(link).position).toBe("fixed");
  },
};

export const Target: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const href = canvas.getByRole("link", { name: "Skip to main content" }).getAttribute("href") ?? "";
    const main = canvas.getByRole("main");

    await expect(`#${main.id}`).toBe(href);
    await expect(main.tabIndex).toBe(-1);
  },
};
