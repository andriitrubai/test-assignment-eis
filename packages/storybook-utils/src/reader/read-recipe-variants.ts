export type RecipeLike = {
  variants?: Record<string, Record<string, unknown>>;
  defaultVariants?: Record<string, unknown>;
};

export type RecipeVariant = {
  name: string;
  values: string[];
  defaultValue?: string;
};

export const readRecipeVariants = (recipe: RecipeLike): RecipeVariant[] =>
  Object.entries(recipe.variants ?? {}).map(([name, values]) => {
    const defaultValue = recipe.defaultVariants?.[name];
    return {
      name,
      values: Object.keys(values),
      ...(defaultValue === undefined ? {} : { defaultValue: String(defaultValue) }),
    };
  });
