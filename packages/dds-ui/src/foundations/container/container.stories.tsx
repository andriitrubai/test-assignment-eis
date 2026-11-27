import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { css } from "@eis/dds-core/css";
import { Typography } from "../typography";
import { Container } from ".";

const content = css({
  paddingBlock: "8",
  paddingInline: "4",
  background: "bg.surface",
  borderWidth: "1",
  borderStyle: "dashed",
  borderColor: "border.strong",
});

const pagePadding = () => {
  if (window.matchMedia("(min-width: 80rem)").matches) return "104px";
  if (window.matchMedia("(min-width: 40rem)").matches) return "32px";
  return "16px";
};

const extendedPagePadding = () => (window.matchMedia("(min-width: 40rem)").matches ? "32px" : "16px");

const meta = {
  title: "Foundations/Container",
  component: Container,
  args: { width: "default" },
  argTypes: {
    width: { control: "inline-radio", options: ["default", "extended"] },
    component: {
      control: "select",
      options: ["div", "section", "main", "header", "footer", "article", "aside", "nav"],
    },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Centres page content at the DDS content width and adds the page padding. Section padding and background belong to the section that wraps it.",
      },
    },
  },
  render: (args) => (
    <Container {...args} data-testid="container">
      <div className={content}>
        <Typography.Text>Container content</Typography.Text>
      </div>
    </Container>
  ),
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const element = within(canvasElement).getByTestId("container");
    const style = getComputedStyle(element);

    await expect(element.tagName).toBe("DIV");
    await expect(style.maxWidth).toBe("1288px");
    await expect(style.boxSizing).toBe("content-box");
    await expect(style.paddingLeft).toBe(pagePadding());
    await expect(style.paddingRight).toBe(pagePadding());
  },
};

export const Extended: Story = {
  args: { width: "extended" },
  play: async ({ canvasElement }) => {
    const style = getComputedStyle(within(canvasElement).getByTestId("container"));

    await expect(style.maxWidth).toBe("1432px");
    await expect(style.paddingLeft).toBe(extendedPagePadding());
    await expect(style.paddingRight).toBe(extendedPagePadding());
  },
};

export const Polymorphic: Story = {
  args: { component: "section", "aria-label": "Section" },
  play: async ({ canvasElement }) => {
    const element = within(canvasElement).getByRole("region", { name: "Section" });

    await expect(element.tagName).toBe("SECTION");
  },
};
