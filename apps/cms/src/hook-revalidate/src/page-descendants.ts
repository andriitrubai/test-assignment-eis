import type { PagesEntity, PlainFields } from "@eis/cms-common";

export type PageParent = {
  id: string;
  parentId: string | null;
};

export const descendantIds = (rootIds: ReadonlySet<string>, pages: readonly PageParent[]): string[] => {
  const children = new Map<string, string[]>();

  for (const page of pages) {
    if (page.parentId === null) continue;

    const list = children.get(page.parentId) ?? [];

    list.push(page.id);
    children.set(page.parentId, list);
  }

  const result: string[] = [];
  const queue = [...rootIds].flatMap((id) => children.get(id) ?? []);
  const seen = new Set<string>(rootIds);

  while (queue.length > 0) {
    const id = queue.shift();

    if (id === undefined || seen.has(id)) continue;

    seen.add(id);
    result.push(id);
    queue.push(...(children.get(id) ?? []));
  }

  return result;
};

export const toPageParents = (pages: readonly Pick<PlainFields<PagesEntity>, "id" | "parent">[]): PageParent[] => {
  return pages.map((page) => ({
    id: String(page.id),
    parentId: page.parent == null ? null : String(page.parent),
  }));
};
