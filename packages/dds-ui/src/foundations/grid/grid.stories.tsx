import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { css } from "@eis/dds-core/css";
import { Stack } from "../stack";
import { Typography } from "../typography";
import { Grid } from ".";

const cell = css({
  minHeight: "12",
  paddingBlock: "3",
  paddingInline: "2",
  background: "bg.surface",
  borderWidth: "1",
  borderStyle: "dashed",
  borderColor: "border.strong",
});

const section = css({ padding: "4" });

const gapSizes = { xs: "16px", sm: "24px", md: "32px", lg: "48px" } as const;

const figmaCombinations = [
  { gap: "xs", columns: ["2", "3", "4", "6", "12"] },
  { gap: "sm", columns: ["2", "3", "4", "6", "12"] },
  { gap: "md", columns: ["2", "3", "4"] },
  { gap: "lg", columns: ["2", "3", "4"] },
] as const;

const atLeast = (width: string) => window.matchMedia(`(min-width: ${width})`).matches;

const tracks = (element: HTMLElement) => getComputedStyle(element).gridTemplateColumns.split(" ").length;

const Cells = ({ count }: { count: number }) =>
  Array.from({ length: count }, (_, index) => (
    <Grid.Item key={index} className={cell}>
      <Typography.Text size="sm">{index + 1}</Typography.Text>
    </Grid.Item>
  ));

const meta = {
  title: "Foundations/Grid",
  component: Grid.Root,
  args: { columns: "3", gap: "md" },
  argTypes: {
    columns: { control: "inline-radio", options: ["2", "3", "4", "6", "12"] },
    gap: { control: "inline-radio", options: ["xs", "sm", "md", "lg"] },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Content grid from the DDS container grid styles. Figma pairs `xs` and `sm` gaps with 2, 3, 4, 6 or 12 columns, and `md` and `lg` gaps with 2, 3 or 4 columns. `Grid.Item` takes `span` and `start`. Every prop accepts a responsive object.",
      },
    },
  },
  render: (args) => (
    <Grid.Root {...args} className={section} data-testid="grid">
      <Cells count={6} />
    </Grid.Root>
  ),
} satisfies Meta<typeof Grid.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const grid = within(canvasElement).getByTestId("grid");

    await expect(tracks(grid)).toBe(3);
    await expect(getComputedStyle(grid).columnGap).toBe("32px");
    await expect(getComputedStyle(grid).rowGap).toBe("32px");
  },
};

export const FigmaCombinations: Story = {
  render: () => (
    <Stack direction="column" gap="lg" className={section}>
      {figmaCombinations.flatMap(({ gap, columns }) =>
        columns.map((count) => (
          <Stack key={`${gap}-${count}`} direction="column" gap="2">
            <Typography.Text size="sm" color="muted">
              gap=&quot;{gap}&quot; columns=&quot;{count}&quot;
            </Typography.Text>
            <Grid.Root columns={count} gap={gap} data-testid={`grid-${gap}-${count}`}>
              <Cells count={Number(count)} />
            </Grid.Root>
          </Stack>
        )),
      )}
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    for (const { gap, columns } of figmaCombinations) {
      for (const count of columns) {
        const grid = canvas.getByTestId(`grid-${gap}-${count}`);

        await expect(tracks(grid)).toBe(Number(count));
        await expect(getComputedStyle(grid).columnGap).toBe(gapSizes[gap]);
      }
    }
  },
};

export const ItemSpan: Story = {
  render: () => (
    <Grid.Root columns="4" gap="sm" className={section}>
      <Grid.Item span="2" className={cell} data-testid="wide">
        <Typography.Text size="sm">span 2</Typography.Text>
      </Grid.Item>
      <Grid.Item className={cell} data-testid="narrow">
        <Typography.Text size="sm">1</Typography.Text>
      </Grid.Item>
      <Grid.Item className={cell}>
        <Typography.Text size="sm">1</Typography.Text>
      </Grid.Item>
      <Grid.Item span="full" className={cell} data-testid="full">
        <Typography.Text size="sm">full</Typography.Text>
      </Grid.Item>
    </Grid.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const wide = canvas.getByTestId("wide").getBoundingClientRect().width;
    const narrow = canvas.getByTestId("narrow").getBoundingClientRect().width;
    const full = canvas.getByTestId("full").getBoundingClientRect().width;

    await expect(wide).toBeCloseTo(narrow * 2 + 24, 0);
    await expect(full).toBeCloseTo(narrow * 4 + 24 * 3, 0);
  },
};

export const Responsive: Story = {
  render: () => (
    <Grid.Root columns={{ base: "2", lg: "4" }} gap={{ base: "xs", md: "md" }} className={section} data-testid="grid">
      <Cells count={4} />
    </Grid.Root>
  ),
  play: async ({ canvasElement }) => {
    const grid = within(canvasElement).getByTestId("grid");

    await expect(tracks(grid)).toBe(atLeast("80rem") ? 4 : 2);
    await expect(getComputedStyle(grid).columnGap).toBe(atLeast("64rem") ? "32px" : "16px");
  },
};

export const AsList: Story = {
  render: () => (
    <Grid.Root component="ul" columns="3" gap="sm" className={section}>
      {["One", "Two", "Three"].map((label) => (
        <Grid.Item key={label} component="li" className={cell}>
          <Typography.Text component="span">{label}</Typography.Text>
        </Grid.Item>
      ))}
    </Grid.Root>
  ),
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole("list");

    await expect(within(list).getAllByRole("listitem")).toHaveLength(3);
  },
};
