import { defineSlotRecipe } from "@pandacss/dev";

export const navbarLanguageSelector = defineSlotRecipe({
  className: "navbar-language-selector",
  description:
    "Navbar language selector: a menu-item trigger with the language code and a popover list of languages with a check on the selected one.",
  slots: ["root", "trigger", "popover", "listbox", "option", "optionLabel", "optionCheck"],
  base: {
    root: {
      display: "inline-flex",
    },
    trigger: {
      "&&[aria-expanded=true]": { color: "fg.main" },
    },
    popover: {
      minWidth: "[179px]",
      maxHeight: "[370px]",
      padding: "1",
      overflowY: "auto",
      bg: "ui.popover.main",
      borderRadius: "md",
      boxShadow: "default",
      outline: "none",
    },
    listbox: {
      display: "flex",
      flexDirection: "column",
      gap: "0.5",
      outline: "none",
    },
    option: {
      display: "flex",
      alignItems: "center",
      gap: "2",
      height: "11",
      paddingBlock: "2.5",
      paddingInlineStart: "3",
      paddingInlineEnd: "4",
      borderRadius: "[8px]",
      color: "ui.popover.on-popover",
      cursor: "pointer",
      outline: "none",
      transitionProperty: "background-color",
      transitionDuration: "150ms",
      transitionTimingFunction: "ease-in-out",
      _hover: { bg: "ui.popover.main-active" },
      _active: { bg: "ui.popover.main-pressed", transitionDuration: "50ms" },
      "&[data-focus-visible]": {
        bg: "ui.popover.main-active",
        outlineStyle: "solid",
        outlineWidth: "2",
        outlineColor: "accessibility.focus-ring",
        outlineOffset: "-0.5",
      },
    },
    optionLabel: {
      flex: "1",
      minWidth: "0",
    },
    optionCheck: {
      display: "none",
      flexShrink: "0",
      "[data-selected] > &": { display: "inline-flex" },
    },
  },
});
