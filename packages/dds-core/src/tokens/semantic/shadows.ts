import { defineSemanticTokens } from "@pandacss/dev";

const shadow = [
  { offsetX: "0px", offsetY: "1px", blur: "2px", spread: "0px", color: "{colors.custom.shadow}" },
  { offsetX: "0px", offsetY: "2px", blur: "10px", spread: "0px", color: "{colors.custom.shadow}" },
];

const focus = {
  offsetX: "0px",
  offsetY: "0px",
  blur: "0px",
  spread: "2px",
  color: "{colors.accessibility.focus-ring}",
};

const focusForms = {
  offsetX: "0px",
  offsetY: "0px",
  blur: "6px",
  spread: "0px",
  color: "{colors.accessibility.focus-ring-alpha}",
};

const focusFormsStrong = {
  offsetX: "0px",
  offsetY: "0px",
  blur: "6px",
  spread: "2px",
  color: "{colors.accessibility.focus-ring-alpha}",
};

const overflowRight = {
  inset: true,
  offsetX: "-16px",
  offsetY: "0px",
  blur: "8px",
  spread: "-8px",
  color: "{colors.bg.surface}",
};

const overflowTop = {
  inset: true,
  offsetX: "0px",
  offsetY: "16px",
  blur: "16px",
  spread: "-16px",
  color: "{colors.custom.form-element-bg}",
};

const overflowBottom = {
  inset: true,
  offsetX: "0px",
  offsetY: "-16px",
  blur: "16px",
  spread: "16px",
  color: "{colors.custom.form-element-bg}",
};

export const shadows = defineSemanticTokens.shadows({
  default: { value: { base: shadow, _bold: shadow, _dark: shadow } },
  focus: {
    DEFAULT: { value: { base: focus, _bold: focus, _dark: focus } },
    forms: { value: { base: focusForms, _bold: focusForms, _dark: focusForms } },
    "forms-strong": {
      value: { base: focusFormsStrong, _bold: focusFormsStrong, _dark: focusFormsStrong },
    },
  },
  "content-overflow": {
    right: { value: { base: overflowRight, _bold: overflowRight, _dark: overflowRight } },
    top: { value: { base: overflowTop, _bold: overflowTop, _dark: overflowTop } },
    bottom: { value: { base: overflowBottom, _bold: overflowBottom, _dark: overflowBottom } },
  },
});
