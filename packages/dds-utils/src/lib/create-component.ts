import { defineCreateComponent } from "@react-factory/create-component";

export const createComponent = defineCreateComponent();

export const createHeadingComponent = defineCreateComponent({
  element: "h1",
  polymorphic: ["h1", "h2", "h3", "h4", "h5", "h6"],
});

export const createTextComponent = defineCreateComponent({
  element: "p",
  polymorphic: [
    "p",
    "span",
    "strong",
    "em",
    "b",
    "i",
    "u",
    "s",
    "small",
    "mark",
    "del",
    "ins",
    "sub",
    "sup",
    "abbr",
    "cite",
    "q",
    "time",
    "blockquote",
    "figcaption",
    "label",
    "legend",
  ],
});

export const createSVGComponent = defineCreateComponent({
  element: "svg",
  polymorphic: false,
});
