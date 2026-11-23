import type { ReactNode } from "react";
import "./app.css";

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="et">
    <body>{children}</body>
  </html>
);

export default RootLayout;
