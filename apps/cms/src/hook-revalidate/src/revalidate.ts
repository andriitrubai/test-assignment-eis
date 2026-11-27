import type { ApiExtensionContext, RegisterFunctions } from "@directus/extensions";
import type { SchemaOverview } from "@directus/types";

import { itemsServiceFactory, type PlainFields, type RevalidationLogEntity } from "@eis/cms-common";

import { findAffectedPages, type PageEffect } from "./find-pages";
import { descendantIds, toPageParents } from "./page-descendants";

const retentionMs = 24 * 60 * 60 * 1000;
const debounceMs = 400;
const secretHeader = "x-revalidate-secret";

type Pending = {
  settings: boolean;
  pageIds: Set<string>;
  expand: Set<string>;
  sourceCollection: string;
  sourceItem: string;
};

type EventContext = {
  database: ApiExtensionContext["database"];
  schema: SchemaOverview | null;
};

const emptyPending = (): Pending => ({
  settings: false,
  pageIds: new Set(),
  expand: new Set(),
  sourceCollection: "",
  sourceItem: "",
});

const parseOrigin = (value: string): string | null => {
  try {
    const url = new URL(value);

    if (url.protocol !== "http:" && url.protocol !== "https:") return null;

    const path = url.pathname.replace(/\/$/, "");

    return `${url.origin}${path}${url.search}`;
  } catch {
    return null;
  }
};

const siteUrl = (): { url: string | null; error: string | null } => {
  const internal = process.env.WEB_INTERNAL_URL?.trim();

  if (internal) {
    const url = parseOrigin(internal);

    return { url, error: url ? null : "WEB_INTERNAL_URL is not a URL" };
  }

  const url = parseOrigin(process.env.WEB_PUBLIC_URL?.trim() ?? "");

  return { url, error: url ? null : "WEB_PUBLIC_URL is not set" };
};

const createRevalidator = (context: ApiExtensionContext) => {
  const { database } = context;
  let pending = emptyPending();
  let timer: NodeJS.Timeout | undefined;
  let flushing = false;

  const logs = async () => {
    const [service] = await itemsServiceFactory(["revalidation_log"], context, database);

    return service;
  };

  const prune = async () => {
    try {
      const service = await logs();

      await service.deleteByQuery(
        { filter: { date_created: { _lt: new Date(Date.now() - retentionMs).toISOString() } } },
        { emitEvents: false },
      );
    } catch (error) {
      console.error("Revalidation log prune failed", error);
    }
  };

  const writeLog = async (entry: {
    sourceCollection: string;
    sourceItem: string;
    path: string | null;
    statusCode: number | null;
    error: string | null;
    response: string | null;
  }) => {
    const service = await logs();
    const row: Partial<PlainFields<RevalidationLogEntity>> = {
      source_collection: entry.sourceCollection,
      source_item: entry.sourceItem,
      path: entry.path,
      status_code: entry.statusCode,
      error: entry.error,
      response: entry.response,
    };

    await service.createOne(row, { emitEvents: false });
  };

  const callEndpoint = async (
    body: { id: string } | { scope: "site" },
    source: Pick<Pending, "sourceCollection" | "sourceItem">,
  ) => {
    const path = "id" in body ? body.id : "*";
    const site = siteUrl();
    const secret = process.env.REVALIDATE_SECRET?.trim();
    const save = (statusCode: number | null, error: string | null, response: string | null) => {
      return writeLog({
        sourceCollection: source.sourceCollection,
        sourceItem: source.sourceItem,
        path,
        statusCode,
        error,
        response,
      });
    };

    if (!site.url || !secret) {
      await save(null, site.url ? "REVALIDATE_SECRET is not set" : site.error, null);
      return;
    }

    const url = `${site.url}/api/revalidate`;

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          [secretHeader]: secret,
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(10_000),
      });
      const responseBody = await response.text();

      await save(response.status, response.ok ? null : responseBody || `HTTP ${response.status}`, responseBody);
    } catch (error) {
      await save(null, error instanceof Error ? `${error.message} ${url}` : "Revalidation request failed", null);
    }
  };

  const flush = async () => {
    if (flushing) {
      scheduleFlush();
      return;
    }

    flushing = true;
    const batch = pending;
    pending = emptyPending();

    try {
      await prune();

      if (batch.settings) {
        await callEndpoint({ scope: "site" }, batch);
        return;
      }

      const [pages] = await itemsServiceFactory(["pages"], context, database);
      const records = toPageParents(await pages.readByQuery({ fields: ["id", "parent"], limit: -1 }));
      const pageIds = new Set(batch.pageIds);

      for (const id of descendantIds(batch.expand, records)) pageIds.add(id);

      for (const id of pageIds) {
        await callEndpoint({ id }, batch);
      }
    } catch (error) {
      console.error("Revalidation flush failed", error);
    } finally {
      flushing = false;

      if (pending.settings || pending.pageIds.size > 0) scheduleFlush();
    }
  };

  const scheduleFlush = () => {
    if (timer) clearTimeout(timer);

    timer = setTimeout(() => {
      timer = undefined;
      void flush();
    }, debounceMs);
  };

  const enqueue = async (collection: string, keys: readonly unknown[], event: EventContext) => {
    const ids = keys.filter((key) => key !== undefined && key !== null).map(String);

    if (ids.length === 0) return;

    try {
      const schema = event.schema ?? (await context.getSchema());
      const effect = await findAffectedPages(context, event.database, schema, collection, ids);

      if (!effect.settings && effect.pageIds.size === 0) return;

      merge(effect, collection, ids);
      scheduleFlush();
    } catch (error) {
      console.error("Revalidation lookup failed", collection, error);
    }
  };

  const merge = (effect: PageEffect, collection: string, ids: readonly string[]) => {
    pending.settings = pending.settings || effect.settings;

    for (const id of effect.pageIds) pending.pageIds.add(id);

    if (effect.expandDescendants) {
      for (const id of effect.pageIds) pending.expand.add(id);
    }

    pending.sourceCollection = collection;
    pending.sourceItem = ids.join(",");
  };

  return { enqueue, prune };
};

export const registerRevalidation = ({ filter, action, schedule }: RegisterFunctions, context: ApiExtensionContext) => {
  const revalidator = createRevalidator(context);

  filter("items.delete", async (payload, meta, event) => {
    if (Array.isArray(payload)) {
      await revalidator.enqueue(String(meta["collection"]), payload, event);
    }

    return payload;
  });

  action("items.create", (meta, event) => {
    void revalidator.enqueue(String(meta["collection"]), [meta["key"]], event);
  });

  action("items.update", (meta, event) => {
    const keys = Array.isArray(meta["keys"]) ? meta["keys"] : [];

    void revalidator.enqueue(String(meta["collection"]), keys, event);
  });

  schedule("0 * * * *", () => revalidator.prune());
};
