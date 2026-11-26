import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { css } from "@eis/dds-core/css";
import { Typography } from "../typography";
import { Stack } from ".";

const item = css({
  paddingBlock: "3",
  paddingInline: "4",
  background: "bg.surface",
  borderWidth: "1",
  borderStyle: "dashed",
  borderColor: "border.strong",
});

const section = css({ padding: "4" });

const items = ["One", "Two", "Three"] as const;

const Items = () =>
  items.map((label) => (
    <div key={label} className={item}>
      <Typography.Text>{label}</Typography.Text>
    </div>
  ));

const stackGaps = ["xs", "sm", "md", "lg"] as const;

const spacingGaps = ["1", "2", "4", "8", "16"] as const;

const atLeast = (width: string) => window.matchMedia(`(min-width: ${width})`).matches;

const meta = {
  title: "Foundations/Stack",
  component: Stack,
  argTypes: {
    direction: { control: "inline-radio", options: ["row", "column"] },
    gap: { control: "select", options: [...stackGaps, ...spacingGaps] },
    align: { control: "inline-radio", options: ["start", "center", "end", "stretch", "baseline"] },
    justify: { control: "inline-radio", options: ["start", "center", "end", "between"] },
    wrap: { control: "boolean" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Flex stack. `gap` takes the DDS stack gaps `xs` to `lg` or a spacing key. Every prop accepts a responsive object. Without `direction` the stack is a row.",
      },
    },
  },
  render: (args) => (
    <Stack {...args} data-testid="stack">
      <Items />
    </Stack>
  ),
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const style = getComputedStyle(within(canvasElement).getByTestId("stack"));

    await expect(style.display).toBe("flex");
    await expect(style.flexDirection).toBe("row");
  },
};

export const Column: Story = {
  args: { direction: "column", gap: "md" },
  play: async ({ canvasElement }) => {
    const style = getComputedStyle(within(canvasElement).getByTestId("stack"));

    await expect(style.flexDirection).toBe("column");
    await expect(style.rowGap).toBe(atLeast("40rem") ? "32px" : "16px");
  },
};

export const StackGaps: Story = {
  render: () => (
    <Stack direction="column" gap="lg" className={section}>
      {stackGaps.map((gap) => (
        <Stack key={gap} direction="column" gap="xs">
          <Typography.Text size="sm" color="muted">
            gap=&quot;{gap}&quot;
          </Typography.Text>
          <Stack gap={gap} data-testid={`stack-${gap}`}>
            <Items />
          </Stack>
        </Stack>
      ))}
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const wide = atLeast("40rem");
    const expected = { xs: "16px", sm: wide ? "24px" : "16px", md: wide ? "32px" : "16px", lg: wide ? "48px" : "16px" };

    for (const gap of stackGaps) {
      await expect(getComputedStyle(canvas.getByTestId(`stack-${gap}`)).columnGap).toBe(expected[gap]);
    }
  },
};

export const SpacingGaps: Story = {
  render: () => (
    <Stack direction="column" gap="lg" className={section}>
      {spacingGaps.map((gap) => (
        <Stack key={gap} direction="column" gap="xs">
          <Typography.Text size="sm" color="muted">
            gap=&quot;{gap}&quot;
          </Typography.Text>
          <Stack gap={gap} data-testid={`stack-${gap}`}>
            <Items />
          </Stack>
        </Stack>
      ))}
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    for (const gap of spacingGaps) {
      await expect(getComputedStyle(canvas.getByTestId(`stack-${gap}`)).columnGap).toBe(`${Number(gap) * 4}px`);
    }
  },
};

export const Alignment: Story = {
  args: { align: "center", justify: "between", gap: "4" },
  play: async ({ canvasElement }) => {
    const style = getComputedStyle(within(canvasElement).getByTestId("stack"));

    await expect(style.alignItems).toBe("center");
    await expect(style.justifyContent).toBe("space-between");
  },
};

export const Wrap: Story = {
  args: { wrap: true, gap: "4" },
  play: async ({ canvasElement }) => {
    await expect(getComputedStyle(within(canvasElement).getByTestId("stack")).flexWrap).toBe("wrap");
  },
};

export const Responsive: Story = {
  render: () => (
    <Stack direction={{ base: "column", sm: "row" }} gap={{ base: "2", sm: "8" }} data-testid="stack">
      <Items />
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const style = getComputedStyle(within(canvasElement).getByTestId("stack"));
    const wide = atLeast("48rem");

    await expect(style.flexDirection).toBe(wide ? "row" : "column");
    await expect(style.rowGap).toBe(wide ? "32px" : "8px");
  },
};

export const AsList: Story = {
  render: () => (
    <Stack component="ul" direction="column" gap="2">
      {items.map((label) => (
        <li key={label} className={item}>
          <Typography.Text component="span">{label}</Typography.Text>
        </li>
      ))}
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole("list");

    await expect(list.tagName).toBe("UL");
    await expect(within(list).getAllByRole("listitem")).toHaveLength(items.length);
  },
};
