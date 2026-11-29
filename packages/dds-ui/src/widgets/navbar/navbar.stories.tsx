import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentProps, ReactNode } from "react";
import { useState } from "react";
import { ListBox } from "react-aria-components";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { Icon } from "@eis/dds-assets";
import { Logo } from "@eis/dds-branding";
import { token } from "@eis/dds-core/tokens";
import { figmaDesign } from "@eis/storybook-utils";
import figma from "./__figma__/figma.json";
import figmaLanguageSelector from "./__figma__/language-selector/figma.json";
import figmaMenuItem from "./__figma__/menu-item/figma.json";
import figmaMenuPanel from "./__figma__/menu-panel/figma.json";
import figmaMobileMenuItem from "./__figma__/mobile-menu-item/figma.json";
import figmaSearch from "./__figma__/search/figma.json";
import figmaSelectMenuItem from "./__figma__/select-menu-item/figma.json";
import figmaSubmenuItem from "./__figma__/submenu-item/figma.json";
import { Typography } from "../../foundations";
import { Button } from "../../primitives";
import { Navbar } from ".";

const meta = {
  title: "Widgets/Navbar",
  component: Navbar.Root,
  parameters: { layout: "centered", ...figmaDesign(figma) },
} satisfies Meta<typeof Navbar.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

type MenuLinkStory = StoryObj<typeof Navbar.MenuLink>;

export const MenuLink: MenuLinkStory = {
  parameters: { ...figmaDesign(figmaMenuItem) },
  args: { href: "#", children: "Menu item", selected: false, placement: "default" },
  argTypes: {
    selected: { control: "boolean" },
    placement: { control: "inline-radio", options: ["default", "top-menu-bar"] },
  },
  render: (args) => <Navbar.MenuLink {...args} />,
};

export const MenuLinkTypes: MenuLinkStory = {
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["default", "top-menu-bar"] as const).map((placement) => (
        <div key={placement} style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Navbar.MenuLink href="#" placement={placement}>
            Menu item
          </Navbar.MenuLink>
          <Navbar.MenuLink href="#" placement={placement} selected>
            Selected
          </Navbar.MenuLink>
          <Navbar.MenuLink href="https://example.com" placement={placement} external>
            External
          </Navbar.MenuLink>
          <Navbar.MenuLink href="#" placement={placement} icon={<Icon.Heart />}>
            With icon
          </Navbar.MenuLink>
          <Navbar.MenuLink href="#" placement={placement} icon={<Icon.Search />} aria-label="Search" />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const [selected] = canvas.getAllByRole("link", { name: "Selected" });

    await expect(selected).toHaveAttribute("aria-current", "page");
    await expect(canvas.getAllByRole("link", { name: "Search" })).toHaveLength(2);
  },
};

const onValueChange = fn();

export const MenuTrigger: Story = {
  args: { onValueChange },
  render: (args) => (
    <Navbar.Root {...args}>
      <Navbar.MenuTrigger value="services">Services</Navbar.MenuTrigger>
      <Navbar.MenuTrigger value="about" selected>
        About
      </Navbar.MenuTrigger>
    </Navbar.Root>
  ),
  play: async ({ canvasElement, args }) => {
    if (!window.matchMedia(`(min-width: ${token("breakpoints.lg")})`).matches) return;
    const canvas = within(canvasElement);
    const services = canvas.getByRole("button", { name: "Services" });
    const about = canvas.getByRole("button", { name: "About" });

    await expect(about).toHaveAttribute("aria-current", "true");
    await expect(services).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(services);
    await expect(services).toHaveAttribute("aria-expanded", "true");
    await expect(args.onValueChange).toHaveBeenLastCalledWith("services");

    await userEvent.click(about);
    await expect(services).toHaveAttribute("aria-expanded", "false");
    await expect(about).toHaveAttribute("aria-expanded", "true");
    await expect(args.onValueChange).toHaveBeenLastCalledWith("about");

    await userEvent.click(about);
    await expect(about).toHaveAttribute("aria-expanded", "false");
    await expect(args.onValueChange).toHaveBeenLastCalledWith("");
  },
};

export const MenuTriggerControlled: Story = {
  args: { value: "services", onValueChange: fn() },
  render: (args) => (
    <Navbar.Root {...args}>
      <Navbar.MenuTrigger value="services">Services</Navbar.MenuTrigger>
    </Navbar.Root>
  ),
  play: async ({ canvasElement, args }) => {
    const services = within(canvasElement).getByRole("button", { name: "Services" });

    await expect(services).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(services);
    await expect(args.onValueChange).toHaveBeenLastCalledWith("");
    await expect(services).toHaveAttribute("aria-expanded", "true");
  },
};

type SubmenuItemStory = StoryObj<typeof Navbar.SubmenuItem>;

export const SubmenuItem: SubmenuItemStory = {
  parameters: { ...figmaDesign(figmaSubmenuItem) },
  args: { href: "#", children: "Menu subitem", description: "Description" },
  render: (args) => (
    <div style={{ width: 279.5 }}>
      <Navbar.SubmenuItem {...args} />
    </div>
  ),
};

export const SubmenuItemAccessibility: SubmenuItemStory = {
  render: () => (
    <div style={{ display: "grid", gap: 24, width: 279.5 }}>
      <Navbar.SubmenuItem href="/export" description="Support for exporters">
        Export
      </Navbar.SubmenuItem>
      <Navbar.SubmenuItem href="/grants">Grants</Navbar.SubmenuItem>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const exportLink = canvas.getByRole("link", { name: "Export" });

    await expect(exportLink).toHaveAccessibleDescription("Support for exporters");
    await expect(canvas.getByRole("link", { name: "Grants" })).not.toHaveAttribute("aria-describedby");
  },
};

const mobileRow = { width: 311 };

type MobileMenuLinkStory = StoryObj<typeof Navbar.MobileMenuLink>;

export const MobileMenuLink: MobileMenuLinkStory = {
  parameters: { ...figmaDesign(figmaMobileMenuItem) },
  args: { href: "#", children: "Menu item", level: 1, arrow: true },
  argTypes: { level: { control: "inline-radio", options: [1, 2] } },
  render: (args) => (
    <div style={mobileRow}>
      <Navbar.MobileMenuLink {...args} />
    </div>
  ),
};

type MobileMenuTriggerStory = StoryObj<typeof Navbar.MobileMenuTrigger>;

export const MobileMenuTrigger: MobileMenuTriggerStory = {
  args: { children: "Menu item", onPress: fn() },
  render: (args) => (
    <div style={mobileRow}>
      <Navbar.MobileMenuTrigger {...args} />
    </div>
  ),
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Menu item" }));
    await expect(args.onPress).toHaveBeenCalledOnce();
  },
};

type MobileMenuBackStory = StoryObj<typeof Navbar.MobileMenuBack>;

export const MobileMenuBack: MobileMenuBackStory = {
  args: { children: "Menu item", onPress: fn() },
  render: (args) => (
    <div style={mobileRow}>
      <Navbar.MobileMenuBack {...args} />
    </div>
  ),
};

export const MobileMenuList: MobileMenuLinkStory = {
  render: () => (
    <div style={mobileRow}>
      <Navbar.MobileMenuBack>Services</Navbar.MobileMenuBack>
      <Navbar.MobileMenuLink href="#" level={2}>
        Export
      </Navbar.MobileMenuLink>
      <Navbar.MobileMenuLink href="#" level={2} arrow={false}>
        Grants
      </Navbar.MobileMenuLink>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole("button", { name: "Services" })).toBeVisible();
    await expect(canvas.getAllByRole("link")).toHaveLength(2);
    await expect(canvas.queryByRole("separator")).toBeNull();
  },
};

const languages = [
  { value: "et", label: "Eesti keel" },
  { value: "en", label: "English" },
  { value: "fi", label: "Suomi" },
  { value: "de", label: "Deutsch" },
];

type LanguageSelectorStory = StoryObj<typeof Navbar.LanguageSelector>;

export const LanguageSelector: LanguageSelectorStory = {
  parameters: { ...figmaDesign(figmaLanguageSelector) },
  args: { "aria-label": "Language", defaultValue: "en", defaultOpen: true },
  render: (args) => (
    <Navbar.LanguageSelector {...args}>
      {languages.map(({ value, label }) => (
        <Navbar.LanguageOption key={value} value={value}>
          {label}
        </Navbar.LanguageOption>
      ))}
    </Navbar.LanguageSelector>
  ),
};

export const LanguageSelectorSelection: LanguageSelectorStory = {
  args: { "aria-label": "Language", defaultValue: "en", onValueChange: fn(), onOpenChange: fn() },
  render: LanguageSelector.render,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: /EN/ });

    await userEvent.click(trigger);
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(true);

    const body = within(canvasElement.ownerDocument.body);
    await expect(body.getByRole("option", { name: "English" })).toHaveAttribute("aria-selected", "true");

    await userEvent.click(body.getByRole("option", { name: "Suomi" }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith("fi");
    await expect(canvas.getByRole("button", { name: /FI/ })).toBeVisible();
  },
};

export const LanguageSelectorTriggerLabel: LanguageSelectorStory = {
  args: { "aria-label": "Language", defaultValue: "en", triggerLabel: "Language: English, EN" },
  render: (args) => (
    <div style={{ display: "flex", gap: 24 }}>
      {LanguageSelector.render?.(args, {} as never)}
      {LanguageSelector.render?.({ ...args, trigger: "button" }, {} as never)}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getAllByRole("button", { name: "Language: English, EN" })).toHaveLength(2);
  },
};

type LanguageOptionStory = StoryObj<typeof Navbar.LanguageOption>;

export const LanguageOption: LanguageOptionStory = {
  parameters: { ...figmaDesign(figmaSelectMenuItem) },
  args: { value: "culture", children: "Culture" },
  render: (args) => (
    <ListBox aria-label="Options" selectionMode="single" style={{ width: 312 }}>
      <Navbar.LanguageOption {...args} />
    </ListBox>
  ),
};

export const LanguageOptionSelected: LanguageOptionStory = {
  args: { value: "culture", children: "Culture" },
  render: (args) => (
    <ListBox aria-label="Options" selectionMode="single" defaultSelectedKeys={[args.value]} style={{ width: 312 }}>
      <Navbar.LanguageOption {...args} />
    </ListBox>
  ),
};

const topBarToggleItems = ["Business", "Housing"] as const;

const TopBarToggleDemo = () => {
  const [selected, setSelected] = useState<(typeof topBarToggleItems)[number]>("Business");

  return (
    <Navbar.TopBarGroup role="group" aria-label="Directions">
      {topBarToggleItems.map((item) => (
        <Navbar.TopBarToggle key={item} isSelected={item === selected} onChange={() => setSelected(item)}>
          {item}
        </Navbar.TopBarToggle>
      ))}
    </Navbar.TopBarGroup>
  );
};

export const TopBarToggle: Story = {
  render: () => <TopBarToggleDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByRole("group", { name: "Directions" });
    const business = within(group).getByRole("button", { name: "Business" });
    const housing = within(group).getByRole("button", { name: "Housing" });

    await expect(canvas.queryAllByRole("link")).toHaveLength(0);
    await expect(business).toHaveAttribute("aria-pressed", "true");
    await expect(housing).toHaveAttribute("aria-pressed", "false");

    business.focus();
    await userEvent.tab();
    await expect(housing).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(housing).toHaveAttribute("aria-pressed", "true");
    await expect(business).toHaveAttribute("aria-pressed", "false");
  },
};

type SearchStory = StoryObj<typeof Navbar.Search>;

export const Search: SearchStory = {
  parameters: { ...figmaDesign(figmaSearch) },
  args: { "aria-label": "Search the site", placeholder: "Enter keyword" },
  render: (args) => (
    <div style={{ width: 1421 }}>
      <Navbar.Search {...args} />
    </div>
  ),
};

export const SearchMobile: SearchStory = {
  args: Search.args,
  render: (args) => (
    <div style={{ width: 375 }}>
      <Navbar.Search {...args} />
    </div>
  ),
};

const searchColorModes = ["light", "bold", "dark"] as const;

export const SearchFocus: SearchStory = {
  args: Search.args,
  render: (args) => (
    <div style={{ display: "grid", gap: 16, width: 1421 }}>
      {searchColorModes.map((mode) => (
        <div key={mode} data-color-mode={mode}>
          <Navbar.Search {...args} aria-label={`Search the site ${mode}`} title={`Search ${mode}`} />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    for (const mode of searchColorModes) {
      const input = canvas.getByRole("searchbox", { name: `Search the site ${mode}` });
      const group = input.parentElement;

      if (group === null) throw new Error("Search input has no group");
      await expect(getComputedStyle(group).outlineStyle).toBe("none");

      for (let step = 0; step < 10 && document.activeElement !== input; step += 1) {
        await userEvent.tab();
      }
      await expect(input).toHaveFocus();

      const style = getComputedStyle(group);

      await expect(style.outlineStyle).toBe("solid");
      await expect(style.outlineWidth).toBe("2px");
      await expect(style.outlineColor).not.toBe("rgba(0, 0, 0, 0)");
    }
  },
};

export const SearchSubmit: SearchStory = {
  args: { ...Search.args, onSubmit: fn(), onValueChange: fn() },
  render: Search.render,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("searchbox", { name: "Search the site" });

    await expect(canvas.getByRole("search")).toBeVisible();
    await userEvent.type(input, "Presentation");
    await expect(args.onValueChange).toHaveBeenLastCalledWith("Presentation");

    await userEvent.click(canvas.getByRole("button", { name: "Search" }));
    await expect(args.onSubmit).toHaveBeenLastCalledWith("Presentation");

    await userEvent.type(input, "{Enter}");
    await expect(args.onSubmit).toHaveBeenCalledTimes(2);

    await userEvent.click(canvas.getByRole("button", { name: "Clear search" }));
    await expect(input).toHaveValue("");
  },
};

type MobileMenuStory = StoryObj<typeof Navbar.MobileMenu>;

const mobileMenu = (props: ComponentProps<typeof Navbar.MobileMenu> = {}) => (
  <Navbar.MobileMenu aria-label="Main" {...props}>
    <Navbar.MobileMenuList>
      <Navbar.MobileMenuTrigger value="business" arrow={false}>
        Business
      </Navbar.MobileMenuTrigger>
      {["Work & Study", "Visit", "Overview"].map((label) => (
        <Navbar.MobileMenuLink key={label} href="#" arrow={false}>
          {label}
        </Navbar.MobileMenuLink>
      ))}
    </Navbar.MobileMenuList>
    <Navbar.MobileMenuSection value="business">
      <Navbar.MobileMenuBack>Business</Navbar.MobileMenuBack>
      {[1, 2, 3].map((index) => (
        <Navbar.MobileMenuLink key={index} href="#" level={2} arrow={false}>
          Menu subitem
        </Navbar.MobileMenuLink>
      ))}
    </Navbar.MobileMenuSection>
    <Navbar.MobileMenuFooter>
      <Navbar.LanguageSelector aria-label="Language" trigger="button" defaultValue="en">
        {languages.map(({ value, label }) => (
          <Navbar.LanguageOption key={value} value={value}>
            {label}
          </Navbar.LanguageOption>
        ))}
      </Navbar.LanguageSelector>
      <Button iconRight={<Icon.ArrowRight />}>Button</Button>
    </Navbar.MobileMenuFooter>
  </Navbar.MobileMenu>
);

const mobileMenuRender: MobileMenuStory["render"] = (args) => (
  <div style={{ width: 343, height: 529 }}>{mobileMenu(args)}</div>
);

export const MobileMenuLevel1: MobileMenuStory = {
  parameters: { ...figmaDesign(figmaMenuPanel) },
  render: mobileMenuRender,
};

export const MobileMenuLevel2: MobileMenuStory = {
  args: { defaultValue: "business" },
  render: mobileMenuRender,
};

export const MobileMenuNavigation: MobileMenuStory = {
  args: { onValueChange: fn() },
  render: mobileMenuRender,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole("navigation", { name: "Main" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Business" }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith("business");
    await expect(canvas.queryByRole("link", { name: "Visit" })).toBeNull();
    await expect(canvas.queryByRole("button", { name: "Button" })).toBeNull();
    await expect(canvas.getByRole("button", { name: "Business" })).toHaveFocus();
    await expect(canvas.getAllByRole("link", { name: "Menu subitem" })).toHaveLength(3);

    await userEvent.keyboard("{Enter}");
    await expect(args.onValueChange).toHaveBeenLastCalledWith("");
    await expect(canvas.getByRole("link", { name: "Visit" })).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Business" })).toHaveFocus();
  },
};

const mainMenu = ["Business", "Work & Study", "Visit", "Overview"];

const languageSelector = (placement: Navbar.LanguageSelector.Props["placement"] = "default") => (
  <Navbar.LanguageSelector aria-label="Language" defaultValue="en" placement={placement}>
    {languages.map(({ value, label }) => (
      <Navbar.LanguageOption key={value} value={value}>
        {label}
      </Navbar.LanguageOption>
    ))}
  </Navbar.LanguageSelector>
);

type BarOptions = { language: boolean; triggers: boolean };

const bar = ({ language, triggers }: BarOptions) => (
  <Navbar.Bar>
    <Navbar.Logo href="#">
      <Logo.EstoniaCompact label="Estonia" />
    </Navbar.Logo>
    <Navbar.Menu aria-label="Main">
      {mainMenu.map((label, index) =>
        triggers && index < 3 ? (
          <Navbar.MenuTrigger key={label} value={index === 0 ? "business" : label.toLowerCase()}>
            {label}
          </Navbar.MenuTrigger>
        ) : (
          <Navbar.MenuLink key={label} href="#">
            {label}
          </Navbar.MenuLink>
        ),
      )}
    </Navbar.Menu>
    <Navbar.SearchTrigger aria-label="Search" />
    <Navbar.Actions>
      {language && languageSelector()}
      <Button size="sm" iconRight={<Icon.ArrowRight />}>
        Button
      </Button>
    </Navbar.Actions>
    <Navbar.MobileToggle />
  </Navbar.Bar>
);

const megamenuColumns = [
  [
    ["Brand strategy", "Why a strong national brand is important"],
    ["Messages", "What is our story and how do we articulate it as key messages or in sector-specific categories?"],
    ["Estonia's global image", "How our reputation and unique strengths are perceived in different countries"],
  ],
  [
    ["Estonia in numbers", "Data-driven presentation of our best facts"],
    [
      "LUME chatbot",
      "Learn to use the LUME chatbot to find facts and create messages tailored to your specific needs.",
    ],
  ],
];

const panels = (
  <>
    <Navbar.Panel value="business">
      <Navbar.Megamenu>
        <Navbar.MegamenuIntro
          title="Page name"
          description="Description"
          action={<Button iconRight={<Icon.ArrowRight />}>Page name</Button>}
          footer="Subtext"
        />
        {megamenuColumns.map((items, index) => (
          <Navbar.MegamenuColumn key={index}>
            {items.map(([title, description]) => (
              <Navbar.SubmenuItem key={title} href="#" description={description}>
                {title}
              </Navbar.SubmenuItem>
            ))}
          </Navbar.MegamenuColumn>
        ))}
      </Navbar.Megamenu>
    </Navbar.Panel>
    <Navbar.Panel value="search">
      <Navbar.Search aria-label="Search the site" placeholder="Enter keyword" autoFocus />
    </Navbar.Panel>
    <Navbar.Panel value="mobile">
      <div style={{ height: 529 }}>{mobileMenu({ "aria-label": "Mobile menu" })}</div>
    </Navbar.Panel>
  </>
);

const topBar = (
  <Navbar.TopBar>
    <Navbar.TopBarGroup>
      <Navbar.MenuLink href="#" placement="top-menu-bar" selected>
        Menu item
      </Navbar.MenuLink>
      <Navbar.MenuLink href="#" placement="top-menu-bar">
        Menu item
      </Navbar.MenuLink>
    </Navbar.TopBarGroup>
    <Navbar.TopBarGroup>
      <Navbar.MenuLink href="#" placement="top-menu-bar">
        Accessibility
      </Navbar.MenuLink>
      {languageSelector("top-menu-bar")}
    </Navbar.TopBarGroup>
  </Navbar.TopBar>
);

const mobileTopBar = (
  <Navbar.TopBar>
    <Navbar.TopBarGroup>
      <Navbar.MenuTrigger value="sites" placement="top-menu-bar">
        Menu item
      </Navbar.MenuTrigger>
    </Navbar.TopBarGroup>
  </Navbar.TopBar>
);

const navbarStory = (options: BarOptions & { top?: ReactNode }): Story => ({
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <div style={{ width: "100vw" }}>
      <Navbar.Root {...args}>
        {options.top}
        {bar(options)}
        {panels}
      </Navbar.Root>
    </div>
  ),
});

export const Default = navbarStory({ language: true, triggers: false });

export const WithTopBar = navbarStory({ language: false, triggers: false, top: topBar });

export const Megamenu = navbarStory({ language: true, triggers: true });

export const MegamenuWithTopBar = navbarStory({ language: true, triggers: true, top: topBar });

export const Mobile = navbarStory({ language: true, triggers: true });

export const MobileWithTopBar = navbarStory({ language: true, triggers: true, top: mobileTopBar });

export const MegamenuOpen: Story = { ...Megamenu, args: { defaultValue: "business" } };

export const SearchOpen: Story = { ...Megamenu, args: { defaultValue: "search" } };

export const MobileMenuOpen: Story = { ...Mobile, args: { defaultValue: "mobile" } };

const blob = (left: string, top: number, size: number, color: string) => (
  <span
    aria-hidden
    style={{
      position: "absolute",
      left,
      top,
      width: size,
      height: size,
      borderRadius: "50%",
      background: `color-mix(in srgb, var(--colors-${color}) 45%, transparent)`,
    }}
  />
);

export const Playground: Story = {
  name: "Navbar",
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <div
      style={{
        position: "relative",
        width: "100vw",
        minHeight: "100vh",
        overflow: "hidden",
        background:
          "linear-gradient(135deg, color-mix(in srgb, var(--colors-ui-brand-main) 12%, var(--colors-bg-surface)), color-mix(in srgb, var(--colors-ui-brand-main) 4%, var(--colors-bg-surface)))",
      }}
    >
      {blob("6%", 56, 72, "ui-brand-main")}
      {blob("34%", 40, 96, "accessibility-focus-ring")}
      {blob("62%", 64, 64, "ui-brand-main")}
      {blob("84%", 48, 88, "accessibility-focus-ring")}
      <div style={{ position: "relative", zIndex: 1 }}>
        <Navbar.Root {...args}>
          {topBar}
          {bar({ language: true, triggers: true })}
          {panels}
        </Navbar.Root>
      </div>
      <main style={{ display: "grid", gap: 24, maxWidth: 960, margin: "0 auto", padding: "64px 32px" }}>
        <Typography.Heading component="h1" size="xl">
          Estonia
        </Typography.Heading>
        {[1, 2, 3, 4].map((index) => (
          <Typography.Text key={index} color="muted">
            Estonia is a country where bright ideas meet a can-do spirit. It combines a rich cultural heritage, a
            commitment to sustainability, and a digital society making it a leader in innovation, environmental
            consciousness, and independent thinking.
          </Typography.Text>
        ))}
      </main>
    </div>
  ),
};

export const Toggles: Story = {
  ...Default,
  args: { onValueChange: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const search = canvas.getByRole("button", { name: "Search" });

    await expect(canvas.getByRole("banner")).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Estonia" })).toBeVisible();
    await userEvent.click(search);
    await expect(search).toHaveAttribute("aria-expanded", "true");
    await expect(search).toHaveAttribute("data-selected", "true");
    await expect(args.onValueChange).toHaveBeenLastCalledWith("search");
    await userEvent.click(search);
    await expect(args.onValueChange).toHaveBeenLastCalledWith("");
  },
};

export const PanelDismiss: Story = {
  ...Megamenu,
  args: { onValueChange: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const search = canvas.getByRole("button", { name: "Search" });

    await userEvent.click(search);
    const input = canvas.getByRole("searchbox", { name: "Search the site" });
    await expect(input).toHaveFocus();

    await userEvent.type(input, "Export");
    await userEvent.keyboard("{Escape}");
    await expect(input).toHaveValue("");
    await waitFor(() => expect(canvas.getByRole("searchbox", { name: "Search the site" })).toBeVisible());

    await userEvent.keyboard("{Escape}");
    await expect(canvas.queryByRole("searchbox"), "closed by Escape").toBeNull();
    await expect(args.onValueChange).toHaveBeenLastCalledWith("");
    await expect(search).toHaveFocus();

    await userEvent.click(search);
    await waitFor(() => expect(canvas.getByRole("searchbox")).toBeVisible());
    const language = canvas.queryByRole("button", { name: /EN/ });
    if (language !== null) {
      const page = within(canvasElement.ownerDocument.body);
      await userEvent.click(language);
      await expect(page.getByRole("listbox")).toBeVisible();
      await userEvent.keyboard("{Escape}");
      await expect(page.queryByRole("listbox")).toBeNull();
      await waitFor(() => expect(canvas.getByRole("searchbox")).toBeVisible());
    }

    await userEvent.click(canvasElement.ownerDocument.body);
    await expect(canvas.queryByRole("searchbox"), "closed by a click outside").toBeNull();
  },
};

export const MegamenuToggle: Story = {
  ...Megamenu,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.queryByRole("button", { name: "Business" });
    if (trigger === null) return;

    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await waitFor(() => expect(canvas.getByRole("heading", { level: 2, name: "Page name" })).toBeVisible());
    await expect(canvas.getByRole("link", { name: "Brand strategy" })).toHaveAccessibleDescription(
      "Why a strong national brand is important",
    );

    await userEvent.click(canvas.getByRole("button", { name: "Work & Study" }));
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(canvas.queryByRole("link", { name: "Brand strategy" })).toBeNull();

    await userEvent.keyboard("{Escape}");
    await expect(canvas.getByRole("button", { name: "Work & Study" })).toHaveAttribute("aria-expanded", "false");
  },
};

const withoutNavigation: NonNullable<Story["decorators"]> = [
  (Story) => (
    <div onClickCapture={(event) => event.preventDefault()}>
      <Story />
    </div>
  ),
];

export const MegamenuLinkCloses: Story = {
  ...Megamenu,
  args: { onValueChange: fn() },
  decorators: withoutNavigation,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.queryByRole("button", { name: "Business" });
    if (trigger === null) return;

    await userEvent.click(trigger);
    await waitFor(() => expect(canvas.getByRole("link", { name: "Brand strategy" })).toBeVisible());

    await userEvent.click(canvas.getByRole("link", { name: "Brand strategy" }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith("");
    await waitFor(() => expect(canvas.queryByRole("link", { name: "Brand strategy" })).toBeNull());
  },
};

export const MobileLinkCloses: Story = {
  ...Mobile,
  args: { onValueChange: fn() },
  decorators: withoutNavigation,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.queryByRole("button", { name: "Open menu" });
    if (toggle === null) return;

    await userEvent.click(toggle);
    await expect(args.onValueChange).toHaveBeenLastCalledWith("mobile");

    await userEvent.click(canvas.getByRole("button", { name: "Business" }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith("mobile");
    await waitFor(() => expect(canvas.getAllByRole("link", { name: "Menu subitem" })).toHaveLength(3));

    await userEvent.click(canvas.getAllByRole("link", { name: "Menu subitem" })[0] as HTMLElement);
    await expect(args.onValueChange).toHaveBeenLastCalledWith("");
    await waitFor(() => expect(canvas.queryByRole("navigation", { name: "Mobile menu" })).toBeNull());
  },
};
