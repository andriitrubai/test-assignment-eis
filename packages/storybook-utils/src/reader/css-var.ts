const dashCase = (value: string) => value.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`);

const escape = (value: string) => value.replace(/[^\w-]/g, (char) => `\\${char}`);

export const toCssVar = (category: string, path: readonly string[]) =>
  `--${[dashCase(category), ...path].map(escape).join("-")}`;
