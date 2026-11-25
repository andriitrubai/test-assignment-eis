/* eslint-disable no-redeclare */
import type { Knex } from "knex";
import type {
  Accountability,
  Aggregate,
  ApiExtensionContext,
  PermissionsAction,
  PrimaryKey,
  Query,
} from "@directus/types";

import type { Schema } from "./schema";

export type QueryOptions = {
  stripNonRequested?: boolean;
  permissionsAction?: PermissionsAction;
  emitEvents?: boolean;
  key?: PrimaryKey | null;
};

/* =========================================================
 *                     TYPE HELPERS
 * ========================================================= */

type Prev = [
  never, // 0
  0,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
];

type NonNull<T> = Exclude<T, null | undefined>;

type ArrayRelationItem<T> = T extends readonly (infer U)[] ? Extract<NonNull<U>, object> : never;

type ObjectRelationItem<T> =
  Extract<NonNull<T>, object> extends infer O ? (O extends readonly unknown[] ? never : O) : never;

type Relation<T> = [ArrayRelationItem<T>] extends [never] ? ObjectRelationItem<T> : ArrayRelationItem<T>;

type SchemaEntity = Schema[keyof Schema];

type SchemaRelation<T> = Extract<Relation<T>, SchemaEntity>;

type IsSchemaRelation<T> = [SchemaRelation<T>] extends [never] ? false : true;

type UnionToIntersection<U> = (U extends unknown ? (x: U) => void : never) extends (x: infer I) => void ? I : never;

export type Prettify<T> = {
  [K in keyof T]: T[K];
};

type PreserveNullable<T, TValue> = TValue | Extract<T, null | undefined>;

type ArrayElement<T> = Extract<NonNull<T>, readonly unknown[]> extends readonly (infer U)[] ? U : never;

type ResolvePlainFieldValue<T> =
  IsSchemaRelation<T> extends false
    ? T
    : IsArrayRelation<T> extends true
      ? PreserveNullable<T, Array<Exclude<NonNull<ArrayElement<T>>, SchemaEntity>>>
      : PreserveNullable<T, Exclude<NonNull<T>, SchemaEntity>>;

export type PlainFields<T> = {
  [K in keyof T]: ResolvePlainFieldValue<T[K]>;
};

type ResolvePlainField<T, K extends keyof T> = {
  [P in K]: ResolvePlainFieldValue<T[P]>;
};

/* =========================================================
 *                     FIELD TREE
 * ========================================================= */

export type FieldNode<T> = ReadonlyArray<
  | "*"
  | keyof T
  | {
      [K in keyof T]?: IsSchemaRelation<T[K]> extends true ? FieldNode<SchemaRelation<T[K]>> : never;
    }
>;

/* =========================================================
 *                  RESULT RESOLVER
 * ========================================================= */

type ExpandedFieldKeys<TFields extends readonly unknown[]> = TFields[number] extends infer TField
  ? TField extends object
    ? keyof TField
    : never
  : never;

type BaseFields<T, TFields extends readonly unknown[]> = "*" extends TFields[number]
  ? Omit<PlainFields<T>, Extract<ExpandedFieldKeys<TFields>, keyof T>>
  : unknown;

type IsArrayRelation<T> = Extract<NonNull<T>, readonly unknown[]> extends never ? false : true;

type ResolveRelationValue<TValue, F, Depth extends number> = Depth extends 0
  ? unknown
  : IsArrayRelation<TValue> extends true
    ? Array<ResolveFields<SchemaRelation<TValue>, Extract<F, readonly unknown[]>, Prev[Depth]>>
    : ResolveFields<SchemaRelation<TValue>, Extract<F, readonly unknown[]>, Prev[Depth]>;

export type ResolveRelation<TValue, F, Depth extends number> = PreserveNullable<
  TValue,
  ResolveRelationValue<TValue, F, Depth>
>;

type ExtractFieldResults<T, F, Depth extends number> = F extends readonly unknown[]
  ? never
  : F extends object
    ? {
        [K in keyof F & keyof T]: ResolveRelation<T[K], F[K], Depth>;
      }
    : F extends keyof T
      ? ResolvePlainField<T, F>
      : never;

type ResolveFieldsInternal<T, TFields extends readonly unknown[], Depth extends number> = UnionToIntersection<
  TFields[number] extends infer F ? ExtractFieldResults<T, F, Depth> : never
>;

export type ResolveFields<T, TFields extends readonly unknown[], Depth extends number = 5> = Prettify<
  BaseFields<T, TFields> & ResolveFieldsInternal<T, TFields, Depth>
>;

/* =========================================================
 *             DIRECTUS FIELD SERIALIZER
 * ========================================================= */

export const serializeFields = (fields: readonly unknown[], prefix = ""): string[] => {
  const result: string[] = [];

  for (const field of fields) {
    if (typeof field === "string") {
      result.push(prefix ? `${prefix}.${field}` : field);
      continue;
    }

    if (typeof field === "object" && field !== null) {
      for (const [key, nested] of Object.entries(field as Record<string, readonly unknown[] | undefined>)) {
        if (!nested) {
          continue;
        }

        result.push(...serializeFields(nested, prefix ? `${prefix}.${key}` : key));
      }
    }
  }

  return result;
};

/* =========================================================
 *                     QUERY TYPES
 * ========================================================= */

export type BaseQueryInput<TCollection> = Omit<Query, "fields" | "deep" | "aggregate" | "group"> & {
  deep?: DeepQuery<TCollection>;
};

export type ReadByQueryInput<TCollection, TFields extends FieldNode<TCollection>> = BaseQueryInput<TCollection> & {
  fields: readonly [...TFields];
};

export type ReadOneQueryInput<TCollection, TFields extends FieldNode<TCollection>> = BaseQueryInput<TCollection> & {
  fields: readonly [...TFields];
};

type CollectionField<TCollection> = Extract<keyof TCollection, string>;

type AggregateField<TCollection> = CollectionField<TCollection> | "*";

type AggregateInput<TCollection> = {
  [K in keyof Aggregate]?: readonly AggregateField<TCollection>[];
};

type GroupInput<TCollection> = readonly CollectionField<TCollection>[];

type NumericAggregateKey = "avg" | "avgDistinct" | "count" | "countDistinct" | "sum" | "sumDistinct" | "countAll";

type ResolveAggregateField<
  TCollection,
  TAggregate extends keyof Aggregate,
  TField extends keyof TCollection,
> = TAggregate extends NumericAggregateKey ? number : ResolvePlainFieldValue<TCollection[TField]>;

type ResolveAggregateEntry<
  TCollection,
  TAggregate extends keyof Aggregate,
  TFields,
> = TFields extends readonly (infer TField)[]
  ? {
      [K in Extract<TField, keyof TCollection>]: ResolveAggregateField<TCollection, TAggregate, K>;
    } & ("*" extends TField
      ? {
          "*": number;
        }
      : unknown)
  : never;

type ResolveAggregate<TCollection, TAggregate extends AggregateInput<TCollection>> = {
  [K in keyof TAggregate & keyof Aggregate]: ResolveAggregateEntry<TCollection, K, TAggregate[K]>;
};

type ResolveGroup<TCollection, TGroup extends GroupInput<TCollection>> = {
  [K in TGroup[number]]: ResolvePlainFieldValue<TCollection[K]>;
};

type ResolveAggregateResult<
  TCollection,
  TAggregate extends AggregateInput<TCollection>,
  TGroup extends GroupInput<TCollection> | undefined,
> = Prettify<
  ResolveAggregate<TCollection, TAggregate> &
    (TGroup extends GroupInput<TCollection> ? ResolveGroup<TCollection, TGroup> : unknown)
>;

type AggregateQueryInput<
  TCollection,
  TAggregate extends AggregateInput<TCollection>,
  TGroup extends GroupInput<TCollection> | undefined = undefined,
> = BaseQueryInput<TCollection> & {
  aggregate: TAggregate;
  group?: TGroup;
  fields?: never;
};

/* =========================================================
 *                     DEEP QUERY
 * ========================================================= */

type RelationKeys<T> = {
  [K in keyof T]-?: IsSchemaRelation<T[K]> extends true ? K : never;
}[keyof T];

type DeepQueryOperators = {
  _filter?: Record<string, unknown>;
  _sort?: string | readonly string[];
  _limit?: number;
  _offset?: number;
  _page?: number;
  _search?: string;
};

export type DeepQuery<T, Depth extends number = 5> = Depth extends 0
  ? Record<string, unknown>
  : {
      [K in RelationKeys<T>]?: DeepQueryOperators & DeepQuery<Relation<T[K]>, Prev[Depth]>;
    };

/* =========================================================
 *               ORIGINAL ITEMS SERVICE
 * ========================================================= */

type OriginalItemsService = InstanceType<ApiExtensionContext["services"]["ItemsService"]>;

/* =========================================================
 *                  PATCHED ITEMS SERVICE
 * ========================================================= */

type PatchedMethods = "readOne" | "readByQuery" | "readSingleton";

export type TypedItemsService<TCollection> = Omit<OriginalItemsService, PatchedMethods> & {
  readByQuery<
    const TAggregate extends AggregateInput<TCollection>,
    const TGroup extends GroupInput<TCollection> | undefined = undefined,
  >(
    query: AggregateQueryInput<TCollection, TAggregate, TGroup>,
    opts?: QueryOptions,
  ): Promise<Array<ResolveAggregateResult<TCollection, TAggregate, TGroup>>>;

  readByQuery(): Promise<Array<PlainFields<TCollection>>>;

  readByQuery(
    query: BaseQueryInput<TCollection> & {
      fields?: never;
      aggregate?: never;
      group?: never;
    },
    opts?: QueryOptions,
  ): Promise<Array<PlainFields<TCollection>>>;

  readByQuery<const TFields extends FieldNode<TCollection>>(
    query: ReadByQueryInput<TCollection, TFields> & {
      aggregate?: never;
      group?: never;
    },
    opts?: QueryOptions,
  ): Promise<Array<ResolveFields<TCollection, TFields>>>;

  readOne(key: string | number, opts?: QueryOptions): Promise<PlainFields<TCollection>>;

  readOne(
    key: string | number,
    query: BaseQueryInput<TCollection> & {
      fields?: never;
    },
    opts?: QueryOptions,
  ): Promise<PlainFields<TCollection>>;

  readOne<const TFields extends FieldNode<TCollection>>(
    key: string | number,
    query: ReadOneQueryInput<TCollection, TFields>,
    opts?: QueryOptions,
  ): Promise<ResolveFields<TCollection, TFields>>;

  readSingleton(opts?: QueryOptions): Promise<PlainFields<TCollection>>;

  readSingleton(
    query: BaseQueryInput<TCollection> & {
      fields?: never;
    },
    opts?: QueryOptions,
  ): Promise<PlainFields<TCollection>>;

  readSingleton<const TFields extends FieldNode<TCollection>>(
    query: ReadOneQueryInput<TCollection, TFields>,
    opts?: QueryOptions,
  ): Promise<ResolveFields<TCollection, TFields>>;
};

/* =========================================================
 *              SERVICE FACTORY RESULT TYPE
 * ========================================================= */

export type ItemsServices<TSchema, TTables extends readonly (keyof TSchema)[]> = {
  [K in keyof TTables]: TTables[K] extends keyof TSchema ? TypedItemsService<TSchema[TTables[K]]> : never;
};

/* =========================================================
 *              FACTORY IMPLEMENTATION
 * ========================================================= */

const hasFields = (
  query: unknown,
): query is {
  fields: readonly unknown[];
} => {
  return (
    typeof query === "object" &&
    query !== null &&
    "fields" in query &&
    Array.isArray((query as { fields?: unknown }).fields)
  );
};

export const itemsServiceFactory = async <const TTables extends readonly (keyof Schema)[]>(
  tables: TTables,
  context: ApiExtensionContext,
  trx?: Knex.Transaction | Knex,
  accountability?: Accountability,
): Promise<ItemsServices<Schema, TTables>> => {
  const { services, getSchema } = context;

  const { ItemsService } = services;

  const schema = await getSchema();

  const result = tables.map((table) => {
    const service = new ItemsService(table as string, {
      schema,
      knex: trx,
      accountability,
    });

    type Collection = Schema[typeof table];

    /* =====================================================
     *                    READ MANY
     * ===================================================== */

    function readByQuery<
      const TAggregate extends AggregateInput<Collection>,
      const TGroup extends GroupInput<Collection> | undefined = undefined,
    >(
      query: AggregateQueryInput<Collection, TAggregate, TGroup>,
      opts?: QueryOptions,
    ): Promise<Array<ResolveAggregateResult<Collection, TAggregate, TGroup>>>;

    function readByQuery(
      query?: BaseQueryInput<Collection> & {
        fields?: never;
        aggregate?: never;
        group?: never;
      },
      opts?: QueryOptions,
    ): Promise<Array<PlainFields<Collection>>>;

    function readByQuery<const TFields extends FieldNode<Collection>>(
      query: ReadByQueryInput<Collection, TFields> & {
        aggregate?: never;
        group?: never;
      },
      opts?: QueryOptions,
    ): Promise<Array<ResolveFields<Collection, TFields>>>;

    async function readByQuery(
      query?: BaseQueryInput<Collection> & {
        fields?: readonly unknown[];
        aggregate?: AggregateInput<Collection>;
        group?: GroupInput<Collection>;
      },
      opts?: QueryOptions,
    ): Promise<unknown[]> {
      const result = await service.readByQuery(
        {
          ...query,
          fields: hasFields(query) ? serializeFields(query.fields) : undefined,
        } as Query,
        opts,
      );

      return result;
    }

    /* =====================================================
     *                     READ ONE
     * ===================================================== */

    function readOne(key: string | number, opts?: QueryOptions): Promise<PlainFields<Collection>>;

    function readOne(
      key: string | number,
      query: BaseQueryInput<Collection> & {
        fields?: never;
      },
      opts?: QueryOptions,
    ): Promise<PlainFields<Collection>>;

    function readOne<const TFields extends FieldNode<Collection>>(
      key: string | number,
      query: ReadOneQueryInput<Collection, TFields>,
      opts?: QueryOptions,
    ): Promise<ResolveFields<Collection, TFields>>;

    async function readOne<const TFields extends FieldNode<Collection>>(
      key: string | number,
      queryOrOpts?:
        | ReadOneQueryInput<Collection, TFields>
        | (BaseQueryInput<Collection> & {
            fields?: never;
          })
        | QueryOptions,
      opts?: QueryOptions,
    ): Promise<PlainFields<Collection> | ResolveFields<Collection, TFields>> {
      const isOpts =
        queryOrOpts !== undefined &&
        ("emitEvents" in queryOrOpts ||
          "stripNonRequested" in queryOrOpts ||
          "permissionsAction" in queryOrOpts ||
          "key" in queryOrOpts);

      const query = isOpts ? undefined : queryOrOpts;
      const resolvedOpts = isOpts ? queryOrOpts : opts;

      const result = await service.readOne(
        key,
        {
          ...query,
          fields: hasFields(query) ? serializeFields(query.fields) : ["*"],
        },
        resolvedOpts,
      );

      return result as PlainFields<Collection> | ResolveFields<Collection, TFields>;
    }

    /* =====================================================
     *                   READ SINGLETON
     * ===================================================== */

    function readSingleton(opts?: QueryOptions): Promise<PlainFields<Collection>>;

    function readSingleton(
      query: BaseQueryInput<Collection> & {
        fields?: never;
      },
      opts?: QueryOptions,
    ): Promise<PlainFields<Collection>>;

    function readSingleton<const TFields extends FieldNode<Collection>>(
      query: ReadOneQueryInput<Collection, TFields>,
      opts?: QueryOptions,
    ): Promise<ResolveFields<Collection, TFields>>;

    async function readSingleton<const TFields extends FieldNode<Collection>>(
      queryOrOpts?:
        | ReadOneQueryInput<Collection, TFields>
        | (BaseQueryInput<Collection> & {
            fields?: never;
          })
        | QueryOptions,
      opts?: QueryOptions,
    ): Promise<PlainFields<Collection> | ResolveFields<Collection, TFields>> {
      const isOpts =
        queryOrOpts !== undefined &&
        ("emitEvents" in queryOrOpts ||
          "stripNonRequested" in queryOrOpts ||
          "permissionsAction" in queryOrOpts ||
          "key" in queryOrOpts);

      const query = isOpts ? undefined : queryOrOpts;
      const resolvedOpts = isOpts ? queryOrOpts : opts;

      const result = await service.readSingleton(
        {
          ...query,
          fields: hasFields(query) ? serializeFields(query.fields) : ["*"],
        },
        resolvedOpts,
      );

      return result as PlainFields<Collection> | ResolveFields<Collection, TFields>;
    }

    /* =====================================================
     *                     PROXY
     * ===================================================== */

    const typedMethods = {
      readByQuery,
      readOne,
      readSingleton,
    };

    return new Proxy(service, {
      get(target, prop, receiver) {
        if (prop in typedMethods) {
          return Reflect.get(typedMethods, prop, receiver);
        }

        return Reflect.get(target, prop, receiver);
      },
    });
  });

  return result as ItemsServices<Schema, TTables>;
};
