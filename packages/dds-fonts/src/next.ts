import localFont from "next/font/local";

export const aino = localFont({
  src: [
    { path: "../files/aino/AinoWeb-Regular.woff2", weight: "400", style: "normal" },
    { path: "../files/aino/AinoWeb-Italic.woff2", weight: "400", style: "italic" },
    { path: "../files/aino/AinoWeb-Bold.woff2", weight: "700", style: "normal" },
    { path: "../files/aino/AinoWeb-BoldItalic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-aino",
  display: "swap",
  preload: false,
});

export const ainoHeadline = localFont({
  src: "../files/aino/AinoWeb-Headline.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-aino-headline",
  display: "swap",
  preload: false,
});

export const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
  preload: false,
});

export const fontVariables = [aino.variable, ainoHeadline.variable, inter.variable];
