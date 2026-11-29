import { token } from "@eis/dds-core/tokens";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { toAppNavbarIcons } from "./lib/app-navbar-icons.server";
import { appNavbarMocks } from "./app-navbar.mock";
import { AppNavbarView } from "./views/app-navbar.view";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

const meta = {
  title: "Domains/App/AppNavbar",
  component: AppNavbarView,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AppNavbarView>;

export default meta;
type Story = StoryObj<typeof meta>;

const isDesktop = () => window.matchMedia(`(min-width: ${token("breakpoints.lg")})`).matches;

const playDesktop = async (canvasElement: HTMLElement) => {
  const canvas = within(canvasElement);
  const housing = canvas.getByRole("button", { name: "Eluase Eestis" });

  await expect(canvas.getByRole("group", { name: "Suunad" })).toBeVisible();
  await expect(canvas.getByRole("button", { name: "Ettevõte Eestis" })).toHaveAttribute("aria-pressed", "true");
  await expect(canvas.getByRole("button", { name: "Meist" })).toBeVisible();

  await userEvent.click(canvas.getByRole("button", { name: "Võimalused" }));
  await expect(canvas.getByRole("link", { name: /Teadmiste arendamine/ })).toHaveAttribute(
    "href",
    "/teadmiste-arendamine",
  );
  await waitFor(() => expect(canvas.getByText("Tüübi järgi")).toBeVisible());
  await userEvent.keyboard("{Escape}");

  await userEvent.click(housing);
  await waitFor(() => expect(housing).toHaveAttribute("aria-pressed", "true"));
  await expect(canvas.queryByRole("button", { name: "Meist" })).toBeNull();
  await expect(canvas.getByRole("button", { name: "Võimalused" })).toBeVisible();
};

const playMobile = async (canvasElement: HTMLElement) => {
  const canvas = within(canvasElement);
  const housing = canvas.getByRole("button", { name: "Eluase Eestis" });

  await userEvent.click(canvas.getByRole("button", { name: "Ava menüü" }));
  await waitFor(() => expect(canvas.getByRole("button", { name: "Võta ühendust" })).toBeVisible());
  await userEvent.click(canvas.getByRole("button", { name: "Meist" }));
  await expect(canvas.getByRole("link", { name: "Kontaktid" })).toHaveAttribute("href", "/kontaktid");
  await userEvent.click(canvas.getByRole("button", { name: "Sulge menüü" }));

  await userEvent.click(housing);
  await waitFor(() => expect(housing).toHaveAttribute("aria-pressed", "true"));
  await userEvent.click(canvas.getByRole("button", { name: "Ava menüü" }));
  await expect(canvas.queryByRole("button", { name: "Meist" })).toBeNull();
  await waitFor(() => expect(canvas.getByRole("button", { name: "Võimalused" })).toBeVisible());
};

export const Full: Story = {
  args: { ...appNavbarMocks.full, icons: toAppNavbarIcons(appNavbarMocks.full) },
  play: async ({ canvasElement }) => {
    await (isDesktop() ? playDesktop(canvasElement) : playMobile(canvasElement));
  },
};

export const Minimal: Story = {
  args: { ...appNavbarMocks.minimal, icons: {} },
};
