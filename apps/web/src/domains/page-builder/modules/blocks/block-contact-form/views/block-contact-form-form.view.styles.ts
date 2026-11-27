import { css } from "@eis/dds-core/css";

export const blockContactFormFormViewStyles = {
  form: css({ display: "flex", flexDirection: "column", gap: "8" }),
  fields: css({ display: "flex", flexDirection: "column", gap: "4" }),
  actions: css({ display: "flex", flexDirection: "column" }),
  submit: css({ alignSelf: "stretch", maxWidth: "none" }),
  status: css({ paddingTop: "4", _empty: { paddingTop: "0" } }),
  error: css({ color: "error.main" }),
};
