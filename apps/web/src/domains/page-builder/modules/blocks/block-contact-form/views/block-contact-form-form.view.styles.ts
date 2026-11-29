import { css } from "@eis/dds-core/css";

export const blockContactFormFormViewStyles = {
  form: css({ display: "flex", flexDirection: "column", gap: "8" }),
  fields: css({ display: "flex", flexDirection: "column", gap: "4" }),
  actions: css({ display: "flex", flexDirection: "column" }),
  consentNotes: css({ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "1" }),
  submit: css({ alignSelf: "stretch", maxWidth: "none" }),
  message: css({ paddingTop: "4" }),
  srOnly: css({ srOnly: true }),
  trap: css({ srOnly: true }),
  captcha: css({ minHeight: "[65px]" }),
  error: css({ paddingTop: "4", color: "error.main" }),
};
