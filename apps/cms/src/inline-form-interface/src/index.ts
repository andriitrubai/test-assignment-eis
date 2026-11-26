import { defineInterface, type InterfaceConfig } from "@directus/extensions";

import InterfaceComponent from "./interface.vue";

const config: InterfaceConfig = defineInterface({
  id: "inline-form-m2o",
  name: "Inline Form",
  description: "Edit a related item inside the current form.",
  icon: "view_agenda",
  component: InterfaceComponent,
  types: ["uuid", "string", "text", "integer", "bigInteger"],
  localTypes: ["m2o"],
  group: "relational",
  relational: true,
  recommendedDisplays: ["related-values"],
  options: [
    {
      field: "createRelatedItem",
      name: "Create Related Item",
      type: "string",
      schema: { default_value: "withContent" },
      meta: {
        width: "full",
        interface: "select-dropdown",
        options: {
          choices: [
            { text: "Only with Content", value: "withContent" },
            { text: "Always", value: "always" },
          ],
        },
      },
    },
    {
      field: "titleDisplayOptions",
      name: "Title Display Options",
      type: "string",
      schema: { default_value: "default" },
      meta: {
        width: "full",
        interface: "select-dropdown",
        options: {
          choices: [
            { text: "Default", value: "default" },
            { text: "Show as divider", value: "show_as_divider" },
            { text: "Hide title", value: "hide" },
          ],
        },
      },
    },
  ],
});

export default config;
