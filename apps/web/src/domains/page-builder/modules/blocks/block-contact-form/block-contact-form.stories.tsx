import { expect, fn, within } from "storybook/test";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { figmaDesign } from "@eis/storybook-utils";

import figma from "./__figma__/figma.json";

import { blockContactFormMocks } from "./block-contact-form.mock";
import { BlockContactFormView } from "./views/block-contact-form.view";

const meta = {
  title: "Domains/PageBuilder/Blocks/BlockContactForm",
  component: BlockContactFormView,
  parameters: { layout: "fullscreen", ...figmaDesign(figma) },
} satisfies Meta<typeof BlockContactFormView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = { args: blockContactFormMocks.full };

export const MultipleContacts: Story = { args: blockContactFormMocks.multipleContacts };

export const Minimal: Story = { args: blockContactFormMocks.minimal };

export const Figma: Story = { args: blockContactFormMocks.figma };

const submitParameters = {
  a11y: { context: { include: ["body"], exclude: ["[data-live-announcer]"] } },
};

const mockFetch = (response: () => Promise<Response>) => () => {
  const original = globalThis.fetch;

  globalThis.fetch = fn(response) as typeof fetch;

  return () => {
    globalThis.fetch = original;
  };
};

const consentName = "Nõustun oma andmete töötlemisega päringule vastamiseks.";

const fillForm = async (
  canvas: ReturnType<typeof within>,
  userEvent: { type: (element: Element, text: string) => Promise<void>; click: (element: Element) => Promise<void> },
) => {
  await userEvent.type(canvas.getByRole("textbox", { name: "Nimi" }), "Mari Maasikas");
  await userEvent.type(canvas.getByRole("textbox", { name: "E-post" }), "mari@example.com");
  await userEvent.type(canvas.getByRole("textbox", { name: "Mobiiltelefoni nr" }), "+372 5555 5555");
  await userEvent.type(canvas.getByRole("textbox", { name: "Ettevõtte nimi" }), "Maasikas OÜ");
  await userEvent.type(canvas.getByRole("textbox", { name: "Küsimus" }), "Soovin infot.");
  await userEvent.click(canvas.getByRole("checkbox", { name: consentName }));
};

export const SubmitInvalid: Story = {
  args: blockContactFormMocks.minimal,
  parameters: submitParameters,
  beforeEach: mockFetch(() => Promise.resolve(new Response(null, { status: 204 }))),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);

    await userEvent.type(canvas.getByRole("textbox", { name: "E-post" }), "mari");
    await userEvent.click(canvas.getByRole("button", { name: "Saada päring" }));

    await expect(canvas.getByRole("textbox", { name: "Nimi" })).toHaveAttribute("aria-invalid", "true");
    await expect(canvas.getByRole("textbox", { name: "Nimi" })).toHaveFocus();
    await expect(canvas.getAllByText("Täida see väli.")).toHaveLength(4);
    await expect(canvas.getByText("Sisesta korrektne e-posti aadress.")).toBeVisible();
    await expect(canvas.getByRole("status")).toHaveTextContent("Vormis on 6 viga.");
    await expect(globalThis.fetch).not.toHaveBeenCalled();

    const announcement = within(canvas.getByRole("status")).getByText("Vormis on 6 viga.");

    await userEvent.click(canvas.getByRole("button", { name: "Saada päring" }));

    await expect(canvas.getByRole("status")).toHaveTextContent("Vormis on 6 viga.");
    await expect(announcement).not.toBeInTheDocument();
    await expect(canvas.getByRole("textbox", { name: "Nimi" })).toHaveFocus();

    await userEvent.type(canvas.getByRole("textbox", { name: "Nimi" }), "Mari");
    await expect(canvas.getByRole("textbox", { name: "Nimi" })).not.toHaveAttribute("aria-invalid");
  },
};

export const SubmitSuccess: Story = {
  args: blockContactFormMocks.minimal,
  parameters: submitParameters,
  beforeEach: mockFetch(() => Promise.resolve(new Response(null, { status: 204 }))),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);

    await fillForm(canvas, userEvent);
    await userEvent.click(canvas.getByRole("button", { name: "Saada päring" }));

    await expect(await canvas.findByText("Täname! Sinu päring on saadetud.")).toBeVisible();
    await expect(canvas.getByRole("status")).toHaveTextContent("Täname! Sinu päring on saadetud.");
    await expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    await expect(globalThis.fetch).toHaveBeenCalledWith("/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: expect.any(String),
    });

    const [, init] = (globalThis.fetch as unknown as ReturnType<typeof fn<typeof fetch>>).mock.calls[0] ?? [];

    await expect(JSON.parse(String(init?.body))).toEqual({
      name: "Mari Maasikas",
      email: "mari@example.com",
      phone: "+372 5555 5555",
      company_name: "Maasikas OÜ",
      message: "Soovin infot.",
      consent: true,
      website: "",
      elapsed_ms: expect.any(Number),
    });
    await expect(canvas.getByRole("textbox", { name: "Nimi" })).toHaveValue("");
    await expect(canvas.getByRole("textbox", { name: "Küsimus" })).toHaveValue("");
  },
};

export const SubmitFailure: Story = {
  args: blockContactFormMocks.minimal,
  parameters: submitParameters,
  beforeEach: mockFetch(() => Promise.resolve(new Response("{}", { status: 502 }))),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);

    await fillForm(canvas, userEvent);
    await userEvent.click(canvas.getByRole("button", { name: "Saada päring" }));

    await expect(await canvas.findByText("Päringu saatmine ebaõnnestus. Proovi hiljem uuesti.")).toBeVisible();
    await expect(canvas.getByRole("status")).toHaveTextContent("Päringu saatmine ebaõnnestus. Proovi hiljem uuesti.");
    await expect(canvas.getByRole("textbox", { name: "Nimi" })).toHaveValue("Mari Maasikas");
  },
};

export const RequiredFields: Story = {
  args: blockContactFormMocks.minimal,
  parameters: submitParameters,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    for (const name of ["Nimi", "E-post", "Mobiiltelefoni nr", "Ettevõtte nimi", "Küsimus"]) {
      await expect(canvas.getByRole("textbox", { name })).toBeRequired();
    }
  },
};

export const Honeypot: Story = {
  args: blockContactFormMocks.minimal,
  parameters: submitParameters,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const trap = canvasElement.querySelector<HTMLInputElement>('input[name="website"]');

    await expect(trap).not.toBeNull();
    await expect(trap).toHaveAttribute("tabindex", "-1");
    await expect(trap?.closest('[aria-hidden="true"]')).not.toBeNull();
    await expect(canvas.queryByRole("textbox", { name: "Website" })).toBeNull();

    await userEvent.click(canvas.getByRole("textbox", { name: "Ettevõtte nimi" }));
    await userEvent.tab();

    await expect(canvas.getByRole("textbox", { name: "Küsimus" })).toHaveFocus();

    await userEvent.tab();

    await expect(canvas.getByRole("checkbox", { name: consentName })).toHaveFocus();

    await userEvent.tab();

    await expect(canvas.getByRole("link", { name: "Isikuandmete töötlemine" })).toHaveFocus();

    await userEvent.tab();

    await expect(canvas.getByRole("button", { name: "Saada päring" })).toHaveFocus();
  },
};

export const PhoneInvalid: Story = {
  args: blockContactFormMocks.minimal,
  parameters: submitParameters,
  beforeEach: mockFetch(() => Promise.resolve(new Response("{}", { status: 201 }))),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);

    await fillForm(canvas, userEvent);
    await userEvent.clear(canvas.getByRole("textbox", { name: "Mobiiltelefoni nr" }));
    await userEvent.type(canvas.getByRole("textbox", { name: "Mobiiltelefoni nr" }), "123");
    await userEvent.click(canvas.getByRole("button", { name: "Saada päring" }));

    await expect(canvas.getByRole("textbox", { name: "Mobiiltelefoni nr" })).toHaveAttribute("aria-invalid", "true");
    await expect(canvas.getByRole("textbox", { name: "Mobiiltelefoni nr" })).toHaveFocus();
    await expect(canvas.getByText("Sisesta korrektne telefoninumber.")).toBeVisible();
    await expect(canvas.getByRole("status")).toHaveTextContent("Vormis on 1 viga.");
    await expect(globalThis.fetch).not.toHaveBeenCalled();
  },
};

export const ConsentRequired: Story = {
  args: blockContactFormMocks.minimal,
  parameters: submitParameters,
  beforeEach: mockFetch(() => Promise.resolve(new Response("{}", { status: 201 }))),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);

    await fillForm(canvas, userEvent);
    await userEvent.click(canvas.getByRole("checkbox", { name: consentName }));
    await userEvent.click(canvas.getByRole("button", { name: "Saada päring" }));

    const consent = canvas.getByRole("checkbox", { name: consentName });

    await expect(consent).toBeRequired();
    await expect(consent).toHaveAttribute("aria-invalid", "true");
    await expect(consent).toHaveFocus();
    await expect(consent).toHaveAccessibleDescription("Isikuandmete töötlemine Kinnita nõusolek.");
    await expect(canvas.getByRole("link", { name: "Isikuandmete töötlemine" })).toHaveAttribute(
      "href",
      "/isikuandmete-tootlemine",
    );
    await expect(canvas.getByRole("status")).toHaveTextContent("Vormis on 1 viga.");
    await expect(globalThis.fetch).not.toHaveBeenCalled();

    await userEvent.click(consent);

    await expect(consent).not.toHaveAttribute("aria-invalid");
  },
};
