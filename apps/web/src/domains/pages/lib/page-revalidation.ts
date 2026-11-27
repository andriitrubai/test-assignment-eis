const pageIdPattern = /^[1-9]\d{0,15}$/;

export const isAllPagesRevalidation = (input: unknown): boolean => {
  return typeof input === "object" && input !== null && "all" in input && input.all === true;
};

export const toPageId = (input: unknown): string | null => {
  if (typeof input !== "object" || input === null || !("id" in input)) {
    return null;
  }

  const { id } = input;

  if (typeof id === "number" && Number.isSafeInteger(id) && id > 0) {
    return String(id);
  }

  return typeof id === "string" && pageIdPattern.test(id) ? id : null;
};

export const toRoutePath = (locale: string, path: string): string => {
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
};
