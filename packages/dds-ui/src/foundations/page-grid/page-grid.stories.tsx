import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { css } from "@eis/dds-core/css";
import { Typography } from "../typography";
import { PageGrid } from ".";

const cell = css({
  minHeight: "16",
  paddingBlock: "3",
  paddingInline: "2",
  background: "bg.surface",
  borderWidth: "1",
  borderStyle: "dashed",
  borderColor: "border.strong",
});

const columnCount = 12;

const atLeast = (width: string) => window.matchMedia(`(min-width: ${width})`).matches;

const expectedColumns = () => {
  if (atLeast("80rem")) return 12;
  if (atLeast("40rem")) return 6;
  return 4;
};

const expectedMargin = () => {
  if (atLeast("120rem")) return "0px";
  if (atLeast("80rem")) return "104px";
  if (atLeast("40rem")) return "32px";
  return "16px";
};

const tracks = (element: HTMLElement) => getComputedStyle(element).gridTemplateColumns.split(" ").length;

const meta = {
  title: "Foundations/PageGrid",
  component: PageGrid.Root,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Page grid from the DDS grid styles: 4 columns on Mobile, 6 on Tablet, 12 on Desktop, capped at 1432px on Desktop wide. `PageGrid.Root` sets the page margin itself, so do not put it inside `Container`. `PageGrid.Item` takes `span` and `start`, each responsive.",
      },
    },
  },
} satisfies Meta<typeof PageGrid.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Columns: Story = {
  render: () => (
    <PageGrid.Root data-testid="grid">
      {Array.from({ length: columnCount }, (_, index) => (
        <PageGrid.Item key={index} span="1" className={cell}>
          <Typography.Text size="sm">{index + 1}</Typography.Text>
        </PageGrid.Item>
      ))}
    </PageGrid.Root>
  ),
  play: async ({ canvasElement }) => {
    const grid = within(canvasElement).getByTestId("grid");
    const style = getComputedStyle(grid);

    await expect(tracks(grid)).toBe(expectedColumns());
    await expect(style.columnGap).toBe(atLeast("40rem") ? "32px" : "16px");
    await expect(style.paddingLeft).toBe(expectedMargin());
    await expect(style.paddingRight).toBe(expectedMargin());
  },
};

export const Layout: Story = {
  render: () => (
    <PageGrid.Root component="main" data-testid="grid">
      <PageGrid.Item component="article" span={{ base: "full", lg: "8" }} className={cell} data-testid="main">
        <Typography.Text>Main content</Typography.Text>
      </PageGrid.Item>
      <PageGrid.Item component="aside" span={{ base: "full", lg: "4" }} className={cell} data-testid="aside">
        <Typography.Text>Sidebar</Typography.Text>
      </PageGrid.Item>
    </PageGrid.Root>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const main = canvas.getByTestId("main").getBoundingClientRect();
    const aside = canvas.getByTestId("aside").getBoundingClientRect();

    await expect(canvas.getByTestId("grid").tagName).toBe("MAIN");

    if (atLeast("80rem")) {
      await expect(main.top).toBe(aside.top);
      await expect(aside.left).toBeGreaterThan(main.right);
      await expect(Math.round(main.width)).toBeGreaterThan(Math.round(aside.width * 2));
    } else {
      await expect(aside.top).toBeGreaterThan(main.top);
      await expect(main.width).toBe(aside.width);
    }
  },
};

export const Offset: Story = {
  render: () => (
    <PageGrid.Root>
      <PageGrid.Item span={{ base: "full", lg: "8" }} start={{ lg: "3" }} className={cell} data-testid="item">
        <Typography.Text>Centred reading column</Typography.Text>
      </PageGrid.Item>
    </PageGrid.Root>
  ),
  play: async ({ canvasElement }) => {
    const style = getComputedStyle(within(canvasElement).getByTestId("item"));

    if (atLeast("80rem")) {
      await expect(style.gridColumnStart).toBe("3");
      await expect(style.gridColumnEnd).toBe("span 8");
    } else {
      await expect(style.gridColumnStart).toBe("1");
      await expect(style.gridColumnEnd).toBe("-1");
    }
  },
};

export const AsList: Story = {
  render: () => (
    <PageGrid.Root component="ul">
      {["One", "Two", "Three", "Four"].map((label) => (
        <PageGrid.Item key={label} component="li" span={{ base: "2", xs: "3", lg: "3" }} className={cell}>
          <Typography.Text component="span">{label}</Typography.Text>
        </PageGrid.Item>
      ))}
    </PageGrid.Root>
  ),
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole("list");

    await expect(within(list).getAllByRole("listitem")).toHaveLength(4);
  },
};
