import "server-only";

import "@/assets/styles/app.css";

import type { App } from "@/infra/types";

export const DocumentShell: App.DocumentShell = ({ children, lang, className }) => {
  return (
    <html lang={lang} className={className}>
      <body>{children}</body>
    </html>
  );
};
