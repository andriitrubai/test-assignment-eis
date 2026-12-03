import { expect, fn, within } from "storybook/test";

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { figmaDesign } from "@eis/storybook-utils";

import figma from "./__figma__/figma.json";

import { blockContactFormMocks } from "./block-contact-form.mock";
import { contactTurnstileAction } from "./view-models/use-contact-form-turnstile.vm";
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

    const summary = canvas.getByRole("group", { name: "Vormis on 6 viga." });

    await expect(canvas.getByRole("textbox", { name: "Nimi" })).toHaveAttribute("aria-invalid", "true");
    await expect(summary).toHaveFocus();
    await expect(within(summary).getAllByRole("link")).toHaveLength(6);
    await expect(
      within(summary).getByRole("link", { name: "E-post: Sisesta korrektne e-posti aadress." }),
    ).toBeVisible();
    await expect(canvas.getAllByText("Täida see väli.")).toHaveLength(4);
    await expect(canvas.getByText("Sisesta korrektne e-posti aadress.")).toBeVisible();
    await expect(canvas.getByRole("status")).toHaveTextContent("Vormis on 6 viga.");
    await expect(globalThis.fetch).not.toHaveBeenCalled();

    const announcement = within(canvas.getByRole("status")).getByText("Vormis on 6 viga.");

    await userEvent.click(canvas.getByRole("button", { name: "Saada päring" }));

    await expect(canvas.getByRole("status")).toHaveTextContent("Vormis on 6 viga.");
    await expect(announcement).not.toBeInTheDocument();
    await expect(canvas.getByRole("group", { name: "Vormis on 6 viga." })).toHaveFocus();
    await expect(canvas.getByRole("link", { name: "Nimi: Täida see väli." })).toHaveAttribute(
      "href",
      `#${canvas.getByRole("textbox", { name: "Nimi" }).id}`,
    );

    await userEvent.type(canvas.getByRole("textbox", { name: "Nimi" }), "Mari");
    await expect(canvas.getByRole("textbox", { name: "Nimi" })).not.toHaveAttribute("aria-invalid");
    await expect(canvas.getByRole("group", { name: "Vormis on 5 viga." })).toBeVisible();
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
      consent_text: "Nõustun oma andmete töötlemisega päringule vastamiseks.",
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

    await expect(canvas.getByRole("link", { name: "andmekaitse@eis.ee" })).toHaveFocus();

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

    const phone = canvas.getByRole("textbox", { name: "Mobiiltelefoni nr" });
    const summary = canvas.getByRole("group", { name: "Vormis on 1 viga." });

    await expect(phone).toHaveAttribute("aria-invalid", "true");
    await expect(summary).toHaveFocus();
    await expect(
      within(summary).getByRole("link", { name: "Mobiiltelefoni nr: Sisesta korrektne telefoninumber." }),
    ).toHaveAttribute("href", `#${phone.id}`);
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
    await expect(canvas.getByRole("group", { name: "Vormis on 1 viga." })).toHaveFocus();
    await expect(consent).toHaveAccessibleDescription(
      "Oma isikuandmetega tutvumiseks, nende parandamiseks või kustutamiseks pöörduge aadressil andmekaitse@eis.ee . Täpsema teabe saamiseks tutvuge dokumendiga Isikuandmete töötlemine . Kinnita nõusolek.",
    );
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

const turnstileSiteKey = "test-site-key";

const mockTurnstile = (token: string | null) => () => {
  const original = window.turnstile;

  window.turnstile = {
    render: fn((_container: HTMLElement, options: { callback: (value: string) => void }) => {
      if (token) options.callback(token);
      return "widget-1";
    }),
    reset: fn(),
    remove: fn(),
  } as unknown as typeof window.turnstile;

  return () => {
    window.turnstile = original;
  };
};

const requestBody = () => {
  const [, init] = (globalThis.fetch as unknown as ReturnType<typeof fn<typeof fetch>>).mock.calls[0] ?? [];

  return JSON.parse(String(init?.body)) as Record<string, unknown>;
};

export const CaptchaSuccess: Story = {
  args: { ...blockContactFormMocks.minimal, turnstileSiteKey },
  parameters: submitParameters,
  beforeEach: () => {
    const restoreFetch = mockFetch(() => Promise.resolve(new Response("{}", { status: 201 })))();
    const restoreTurnstile = mockTurnstile("token-1")();

    return () => {
      restoreFetch();
      restoreTurnstile();
    };
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);

    await expect(window.turnstile?.render).toHaveBeenCalledWith(
      expect.any(HTMLElement),
      expect.objectContaining({
        sitekey: turnstileSiteKey,
        action: contactTurnstileAction,
        theme: "auto",
        size: "flexible",
      }),
    );

    await fillForm(canvas, userEvent);
    await userEvent.click(canvas.getByRole("button", { name: "Saada päring" }));

    await expect(await canvas.findByText("Täname! Sinu päring on saadetud.")).toBeVisible();
    await expect(requestBody()).toMatchObject({ turnstile_token: "token-1", consent: true });
    await expect(window.turnstile?.reset).toHaveBeenCalledWith("widget-1");
  },
};

export const CaptchaRejected: Story = {
  args: { ...blockContactFormMocks.minimal, turnstileSiteKey },
  parameters: submitParameters,
  beforeEach: () => {
    const body = { errors: [{ message: "x", extensions: { code: "CAPTCHA_VALIDATION_ERROR" } }] };
    const restoreFetch = mockFetch(() => Promise.resolve(Response.json(body, { status: 400 })))();
    const restoreTurnstile = mockTurnstile("tampered")();

    return () => {
      restoreFetch();
      restoreTurnstile();
    };
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);

    await fillForm(canvas, userEvent);
    await userEvent.click(canvas.getByRole("button", { name: "Saada päring" }));

    await expect(within(canvas.getByRole("status")).getByText("Kontroll ebaõnnestus. Proovi uuesti.")).toBeVisible();
    await expect(window.turnstile?.reset).toHaveBeenCalledWith("widget-1");
    await expect(canvas.getByRole("textbox", { name: "Nimi" })).toHaveValue("Mari Maasikas");
  },
};

export const CaptchaWithoutToken: Story = {
  args: { ...blockContactFormMocks.minimal, turnstileSiteKey },
  parameters: submitParameters,
  beforeEach: () => {
    const restoreFetch = mockFetch(() => Promise.resolve(new Response("{}", { status: 201 })))();
    const restoreTurnstile = mockTurnstile(null)();

    return () => {
      restoreFetch();
      restoreTurnstile();
    };
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);

    await fillForm(canvas, userEvent);
    await userEvent.click(canvas.getByRole("button", { name: "Saada päring" }));

    await expect(within(canvas.getByRole("status")).getByText("Kontroll ebaõnnestus. Proovi uuesti.")).toBeVisible();
    await expect(globalThis.fetch).not.toHaveBeenCalled();
  },
};

export const WithoutCaptcha: Story = {
  args: blockContactFormMocks.minimal,
  parameters: submitParameters,
  beforeEach: mockTurnstile("token-1"),
  play: async () => {
    await expect(window.turnstile?.render).not.toHaveBeenCalled();
  },
};
