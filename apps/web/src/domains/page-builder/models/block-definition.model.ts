import type { BlockKey } from "./block.model";
import type { ReactNode } from "react";
import type * as z from "zod";

export type BlockSchema = z.ZodType<object>;

export type BlockHeadingLevel = 1 | 2;

export type BlockViewProps = {
  sectionHeadingLevel?: BlockHeadingLevel;
};

export type BlockView<TData> = (data: TData & BlockViewProps) => ReactNode;

export type BlockDefinition<TKey extends BlockKey = BlockKey, TSchema extends BlockSchema = BlockSchema> = {
  key: TKey;
  schema: TSchema;
  View: BlockView<z.output<TSchema>>;
};

export type AnyBlockDefinition = {
  key: BlockKey;
  schema: BlockSchema;
  View: BlockView<never>;
};

export type BlockRegistry = {
  keys: readonly BlockKey[];
  get: (key: string) => AnyBlockDefinition | null;
};
