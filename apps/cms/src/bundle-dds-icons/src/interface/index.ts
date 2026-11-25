import { defineInterface, type InterfaceConfig } from "@directus/extensions";

import InterfaceComponent from "./interface.vue";

const config: InterfaceConfig = defineInterface({
  id: "dds-icon",
  name: "DDS icon",
  icon: "category",
  description: "Icon from the design system",
  component: InterfaceComponent,
  types: ["string"],
  group: "selection",
  recommendedDisplays: ["dds-icon"],
  options: null,
});

export default config;
