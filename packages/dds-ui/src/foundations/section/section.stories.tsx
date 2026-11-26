import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { css } from "@eis/dds-core/css";
import { Container } from "../container";
import { Typography } from "../typography";
import { Section } from ".";

const background = css({ background: "bg.main" });

const content = css({
  paddingBlock: "8",
  paddingInline: "4",
  background: "bg.surface",
  borderWidth: "1",
  borderStyle: "dashed",
  borderColor: "border.strong",
});

const Content = () => (
  <Container>
    <div className={content}>
      <Typography.Text>Section content</Typography.Text>
    </div>
  </Container>
);

const atLeast = (width: string) => window.matchMedia(`(min-width: ${width})`).matches;

const largePadding = () => {
  if (atLeast("1280px")) return "128px";
  if (atLeast("640px")) return "112px";
  return "64px";
};

const expectPaddingY = async (element: HTMLElement, value: string) => {
  const style = getComputedStyle(element);

  await expect(style.paddingTop).toBe(value);
  await expect(style.paddingBottom).toBe(value);
};

const meta = {
  title: "Foundations/Section",
  component: Section,
  argTypes: {
    paddingY: { control: "inline-radio", options: ["sm", "md", "lg"] },
    component: {
      control: "select",
      options: ["section", "div", "header", "footer", "article", "aside"],
    },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Full-width page band with the DDS vertical section padding. `paddingY` takes `sm`, `md` (default) or `lg` and accepts a responsive object. Wraps a `Container` or `PageGrid.Root`, which add the content width and the horizontal page padding. The background is set by the caller.",
      },
    },
  },
  render: (args) => (
    <Section {...args} className={background} data-testid="section">
      <Content />
    </Section>
  ),
} satisfies Meta<typeof Section>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const element = within(canvasElement).getByTestId("section");
    const style = getComputedStyle(element);

    await expect(element.tagName).toBe("SECTION");
    await expect(style.overflowX).toBe("clip");
    await expect(style.overflowY).toBe("clip");
    await expect(style.paddingLeft).toBe("0px");
    await expect(style.paddingRight).toBe("0px");
    await expectPaddingY(element, "64px");
  },
};

export const Small: Story = {
  args: { paddingY: "sm" },
  play: async ({ canvasElement }) => {
    await expectPaddingY(within(canvasElement).getByTestId("section"), "16px");
  },
};

export const Medium: Story = {
  args: { paddingY: "md" },
  play: async ({ canvasElement }) => {
    await expectPaddingY(within(canvasElement).getByTestId("section"), "64px");
  },
};

export const Large: Story = {
  args: { paddingY: "lg" },
  play: async ({ canvasElement }) => {
    await expectPaddingY(within(canvasElement).getByTestId("section"), largePadding());
  },
};

export const Responsive: Story = {
  render: () => (
    <Section paddingY={{ base: "sm", lg: "lg" }} className={background} data-testid="section">
      <Content />
    </Section>
  ),
  play: async ({ canvasElement }) => {
    await expectPaddingY(within(canvasElement).getByTestId("section"), atLeast("1280px") ? "128px" : "16px");
  },
};

export const Labelled: Story = {
  render: () => (
    <Section aria-labelledby="section-heading" className={background}>
      <Container>
        <Typography.Heading id="section-heading">Section heading</Typography.Heading>
      </Container>
    </Section>
  ),
  play: async ({ canvasElement }) => {
    const element = within(canvasElement).getByRole("region", { name: "Section heading" });

    await expect(element.tagName).toBe("SECTION");
  },
};

export const Polymorphic: Story = {
  args: { component: "div" },
  play: async ({ canvasElement }) => {
    const element = within(canvasElement).getByTestId("section");

    await expect(element.tagName).toBe("DIV");
    await expectPaddingY(element, "64px");
  },
};
