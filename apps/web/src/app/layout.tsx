import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./app.css";

export const metadata: Metadata = {
  title: "EIS Platform",
};

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="et">
    <body>{children}</body>
  </html>
);

export default RootLayout;
