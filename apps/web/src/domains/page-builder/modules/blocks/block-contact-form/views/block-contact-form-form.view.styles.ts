import { css } from "@eis/dds-core/css";

export const blockContactFormFormViewStyles = {
  form: css({ display: "flex", flexDirection: "column", gap: "8" }),
  fields: css({ display: "flex", flexDirection: "column", gap: "4" }),
  submit: css({ alignSelf: "stretch", maxWidth: "none" }),
};
