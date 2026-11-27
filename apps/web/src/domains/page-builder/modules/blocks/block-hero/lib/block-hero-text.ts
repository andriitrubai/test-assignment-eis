export const splitBlockHeroTitle = (title: string): { text: string; dot: boolean } =>
  title.endsWith(".") ? { text: title.slice(0, -1), dot: true } : { text: title, dot: false };
