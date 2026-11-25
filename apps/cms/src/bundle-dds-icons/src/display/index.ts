import { defineDisplay, type DisplayConfig } from "@directus/extensions";

import DisplayComponent from "./display.vue";

const config: DisplayConfig = defineDisplay({
  id: "dds-icon",
  name: "DDS icon",
  icon: "category",
  description: "Icon from the design system",
  component: DisplayComponent,
  types: ["string"],
  options: null,
});

export default config;
