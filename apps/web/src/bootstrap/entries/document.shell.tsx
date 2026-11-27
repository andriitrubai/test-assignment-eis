import "server-only";

import "@/assets/styles/app.css";

import { css } from "@eis/dds-core/css";

import type { App } from "@/infra/types";

const body = css({ bg: "bg.main", color: "fg.main" });

export const DocumentShell: App.DocumentShell = ({ children, lang, className }) => {
  return (
    <html lang={lang} className={className}>
      <body className={body}>{children}</body>
    </html>
  );
};
