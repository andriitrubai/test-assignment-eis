import { defineTokens } from "@pandacss/dev";

export const fonts = defineTokens.fonts({
  sans: { value: "var(--font-aino, Aino), sans-serif" },
  headline: { value: 'var(--font-aino-headline, "Aino Headline"), sans-serif' },
  "keyboard-symbols": { value: 'var(--font-inter, "Inter Variable"), sans-serif' },
});
