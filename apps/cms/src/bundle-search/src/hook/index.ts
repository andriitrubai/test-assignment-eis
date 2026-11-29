import { defineHook } from "@directus/extensions";

import { createSearchIndex } from "../index-page";

const changedIds = (value: unknown): string[] => {
  if (Array.isArray(value)) return value.map(String);
  if (value == null) return [];

  return [String(value)];
};

export default defineHook(({ init, action, filter }, context) => {
  const index = createSearchIndex(context);

  init("app.after", async () => {
    await index.reindexPublished();
  });

  filter("items.delete", async (payload, meta, event) => {
    await index.enqueue(String(meta["collection"]), changedIds(payload), event.database);

    return payload;
  });

  action("items.create", (meta, event) => {
    void index.enqueue(String(meta["collection"]), changedIds(meta["key"]), event.database);
  });

  action("items.update", (meta, event) => {
    void index.enqueue(String(meta["collection"]), changedIds(meta["keys"]), event.database);
  });
});
