export const toTitleTemplate = (titleSuffix: string | null): string => {
  return titleSuffix === null ? "%s" : `%s ${titleSuffix}`;
};
